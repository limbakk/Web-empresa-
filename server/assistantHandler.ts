import type {IncomingMessage, ServerResponse} from 'node:http';
import {
  type AssistantLocale,
  type AssistantScopeKey,
  buildSystemInstruction,
  inferSuggestedScope,
} from './agencyKnowledge';

export type AssistantUnavailableReason =
  | 'disabled'
  | 'missing_key'
  | 'unsupported_provider';

export interface AssistantMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface AssistantConfig {
  enabled: boolean;
  provider: string;
  model: string;
  apiKey: string;
  maxMessageChars: number;
  maxHistoryMessages: number;
  maxCompletionTokens: number;
  rateLimitMax: number;
  rateLimitWindowMs: number;
}

const GROQ_CHAT_COMPLETIONS_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_PROVIDER = 'groq';
const DEFAULT_MODEL = 'openai/gpt-oss-20b';
const DEFAULT_MAX_MESSAGE_CHARS = 600;
const DEFAULT_MAX_HISTORY_TURNS = 4; // 4 pairs = 8 messages max
const DEFAULT_MAX_COMPLETION_TOKENS = 400;
const MAX_REQUEST_BODY_BYTES = 16 * 1024;
const REQUEST_TIMEOUT_MS = 20_000;
const DEFAULT_RATE_LIMIT_MAX = 6;
const DEFAULT_RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_RATE_BUCKETS = 2_000;

interface RateBucket {
  count: number;
  resetAt: number;
}

// Best-effort in-memory per-instance rate limiter. For public production traffic,
// pair this with edge/WAF rate limiting on your commercial-compliant free host.
const rateBuckets = new Map<string, RateBucket>();

function clampInt(raw: string | undefined, fallback: number, min: number, max: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

function readConfig(): AssistantConfig {
  const enabled = String(process.env.ASSISTANT_ENABLED ?? '').trim().toLowerCase() === 'true';
  const provider =
    String(process.env.AI_PROVIDER ?? DEFAULT_PROVIDER).trim().toLowerCase() || DEFAULT_PROVIDER;
  const model = String(process.env.GROQ_MODEL ?? DEFAULT_MODEL).trim() || DEFAULT_MODEL;
  const rawKey = String(process.env.GROQ_API_KEY ?? '').trim();
  const isPlaceholderKey =
    rawKey === 'MY_GROQ_API_KEY' ||
    rawKey.startsWith('[') ||
    rawKey.toLowerCase() === 'replace_me';
  const apiKey = isPlaceholderKey ? '' : rawKey;

  const maxMessageChars = clampInt(
    process.env.ASSISTANT_MAX_MESSAGE_CHARS,
    DEFAULT_MAX_MESSAGE_CHARS,
    100,
    1500,
  );
  const maxHistoryTurns = clampInt(
    process.env.ASSISTANT_MAX_HISTORY_TURNS,
    DEFAULT_MAX_HISTORY_TURNS,
    1,
    8,
  );
  const maxCompletionTokens = clampInt(
    process.env.ASSISTANT_MAX_COMPLETION_TOKENS,
    DEFAULT_MAX_COMPLETION_TOKENS,
    64,
    800,
  );
  const rateLimitMax = clampInt(
    process.env.ASSISTANT_RATE_LIMIT_MAX,
    DEFAULT_RATE_LIMIT_MAX,
    2,
    30,
  );
  const rateLimitWindowMs = clampInt(
    process.env.ASSISTANT_RATE_LIMIT_WINDOW_MS,
    DEFAULT_RATE_LIMIT_WINDOW_MS,
    10_000,
    600_000,
  );

  return {
    enabled,
    provider,
    model,
    apiKey,
    maxMessageChars,
    maxHistoryMessages: maxHistoryTurns * 2,
    maxCompletionTokens,
    rateLimitMax,
    rateLimitWindowMs,
  };
}

function getAvailability(config: AssistantConfig): {
  available: boolean;
  reason?: AssistantUnavailableReason;
} {
  if (!config.enabled) {
    return {available: false, reason: 'disabled'};
  }
  if (config.provider !== 'groq') {
    return {available: false, reason: 'unsupported_provider'};
  }
  if (!config.apiKey) {
    return {available: false, reason: 'missing_key'};
  }
  return {available: true};
}

function setSecurityHeaders(res: ServerResponse): void {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

function sendJson(res: ServerResponse, statusCode: number, payload: Record<string, unknown>): void {
  setSecurityHeaders(res);
  res.statusCode = statusCode;
  res.end(JSON.stringify(payload));
}

function getClientIp(req: IncomingMessage): string {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0]?.trim() || 'unknown';
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(
  ip: string,
  maxRequests: number,
  windowMs: number,
): {allowed: boolean; retryAfterSec?: number} {
  const now = Date.now();
  if (rateBuckets.size > MAX_RATE_BUCKETS) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) {
        rateBuckets.delete(key);
      }
    }
    if (rateBuckets.size > MAX_RATE_BUCKETS) {
      rateBuckets.clear();
    }
  }

  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, {count: 1, resetAt: now + windowMs});
    return {allowed: true};
  }

  if (existing.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return {allowed: false, retryAfterSec};
  }

  existing.count += 1;
  return {allowed: true};
}

function isOriginAllowed(req: IncomingMessage): boolean {
  const originHeader = req.headers.origin;
  if (!originHeader || typeof originHeader !== 'string') {
    return true;
  }
  try {
    const originHost = new URL(originHeader).host.toLowerCase();
    const forwardedHost =
      typeof req.headers['x-forwarded-host'] === 'string'
        ? req.headers['x-forwarded-host'].split(',')[0]?.trim().toLowerCase()
        : '';
    const directHost =
      typeof req.headers.host === 'string' ? req.headers.host.trim().toLowerCase() : '';
    if (forwardedHost && originHost === forwardedHost) return true;
    if (directHost && originHost === directHost) return true;
    return false;
  } catch {
    return false;
  }
}

async function readJsonBody(
  req: IncomingMessage,
): Promise<{ok: true; body: unknown} | {ok: false; status: number; code: string}> {
  const maybeReq = req as IncomingMessage & {body?: unknown};
  if (maybeReq.body !== undefined) {
    if (typeof maybeReq.body === 'string') {
      if (Buffer.byteLength(maybeReq.body, 'utf8') > MAX_REQUEST_BODY_BYTES) {
        return {ok: false, status: 413, code: 'payload_too_large'};
      }
      try {
        return {ok: true, body: JSON.parse(maybeReq.body)};
      } catch {
        return {ok: false, status: 400, code: 'invalid_json'};
      }
    }
    return {ok: true, body: maybeReq.body};
  }

  return new Promise((resolve) => {
    let totalBytes = 0;
    const chunks: Buffer[] = [];
    let settled = false;

    req.on('data', (chunk: Buffer) => {
      if (settled) return;
      totalBytes += chunk.length;
      if (totalBytes > MAX_REQUEST_BODY_BYTES) {
        settled = true;
        resolve({ok: false, status: 413, code: 'payload_too_large'});
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({ok: false, status: 400, code: 'empty_body'});
        return;
      }
      try {
        resolve({ok: true, body: JSON.parse(raw)});
      } catch {
        resolve({ok: false, status: 400, code: 'invalid_json'});
      }
    });

    req.on('error', () => {
      if (settled) return;
      settled = true;
      resolve({ok: false, status: 400, code: 'read_error'});
    });
  });
}

function validatePayload(
  raw: unknown,
  config: AssistantConfig,
):
  | {ok: true; locale: AssistantLocale; messages: AssistantMessage[]}
  | {ok: false; code: string; message: string} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {ok: false, code: 'invalid_body', message: 'Expected a JSON object.'};
  }

  const record = raw as Record<string, unknown>;
  const locale: AssistantLocale = record.locale === 'en' ? 'en' : 'es-ES';

  if (!Array.isArray(record.messages) || record.messages.length === 0) {
    return {ok: false, code: 'invalid_messages', message: 'At least one message is required.'};
  }

  if (record.messages.length > config.maxHistoryMessages) {
    return {
      ok: false,
      code: 'history_limit_exceeded',
      message: 'Conversation history exceeds the maximum allowed length.',
    };
  }

  const messages: AssistantMessage[] = [];
  for (const item of record.messages) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return {ok: false, code: 'invalid_message_item', message: 'Invalid message format.'};
    }
    const entry = item as Record<string, unknown>;
    if (entry.role !== 'user' && entry.role !== 'assistant') {
      return {ok: false, code: 'invalid_role', message: 'Invalid message role.'};
    }
    if (typeof entry.text !== 'string') {
      return {ok: false, code: 'invalid_text', message: 'Message text must be a string.'};
    }
    const trimmed = entry.text.trim();
    if (!trimmed) {
      return {ok: false, code: 'empty_message', message: 'Messages cannot be empty.'};
    }
    if (trimmed.length > config.maxMessageChars) {
      return {
        ok: false,
        code: 'message_too_long',
        message: 'A message exceeds the maximum character limit.',
      };
    }
    messages.push({role: entry.role, text: trimmed});
  }

  if (messages[messages.length - 1]?.role !== 'user') {
    return {
      ok: false,
      code: 'invalid_last_turn',
      message: 'The latest message must come from the visitor.',
    };
  }

  return {ok: true, locale, messages};
}

function mapGroqStatus(status: number): {status: number; code: string} {
  if (status === 429) {
    return {status: 429, code: 'provider_rate_limited'};
  }
  if (status === 401 || status === 403) {
    return {status: 503, code: 'provider_auth_error'};
  }
  if (status === 404) {
    return {status: 503, code: 'model_unavailable'};
  }
  return {status: 502, code: 'upstream_error'};
}

interface GroqChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
}

/**
 * Shared server-side HTTP handler used by both:
 * - Existing serverless function entrypoint (/api/assistant.ts)
 * - Local Vite dev middleware (vite.config.ts)
 *
 * Strictly zero-cost Groq Free Tier integration via native fetch:
 * - No SDK dependency
 * - No automatic retries on 429 / quota exhaustion
 * - No automatic fallback to paid models or providers
 * - Never logs message contents, personal data, or API credentials
 */
export async function handleAssistantRequest(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  const config = readConfig();
  const method = (req.method ?? 'GET').toUpperCase();

  if (method === 'GET') {
    const availability = getAvailability(config);
    sendJson(res, 200, {
      available: availability.available,
      ...(availability.reason ? {reason: availability.reason} : {}),
      provider: config.provider,
      maxMessageChars: config.maxMessageChars,
      maxHistoryMessages: config.maxHistoryMessages,
    });
    return;
  }

  if (method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    sendJson(res, 405, {error: 'method_not_allowed'});
    return;
  }

  if (!isOriginAllowed(req)) {
    sendJson(res, 403, {error: 'forbidden_origin'});
    return;
  }

  const availability = getAvailability(config);
  if (!availability.available) {
    sendJson(res, 503, {
      available: false,
      error: 'assistant_unavailable',
      reason: availability.reason,
    });
    return;
  }

  const contentType = String(req.headers['content-type'] ?? '').toLowerCase();
  if (!contentType.includes('application/json')) {
    sendJson(res, 415, {error: 'unsupported_media_type'});
    return;
  }

  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp, config.rateLimitMax, config.rateLimitWindowMs);
  if (!rate.allowed) {
    if (rate.retryAfterSec) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
    }
    sendJson(res, 429, {error: 'rate_limited'});
    return;
  }

  const parsedBody = await readJsonBody(req);
  if (!parsedBody.ok) {
    sendJson(res, parsedBody.status, {error: parsedBody.code});
    return;
  }

  const validated = validatePayload(parsedBody.body, config);
  if (!validated.ok) {
    sendJson(res, 400, {error: validated.code, message: validated.message});
    return;
  }

  const {locale, messages} = validated;
  const systemInstruction = buildSystemInstruction(locale);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const upstreamRes = await fetch(GROQ_CHAT_COMPLETIONS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          {role: 'system', content: systemInstruction},
          ...messages.map((msg) => ({role: msg.role, content: msg.text})),
        ],
        max_completion_tokens: config.maxCompletionTokens,
        temperature: 0.3,
        stream: false,
      }),
      signal: controller.signal,
    });

    if (!upstreamRes.ok) {
      // Pass Retry-After through on 429 without retrying or switching providers.
      const retryAfter = upstreamRes.headers.get('retry-after');
      if (upstreamRes.status === 429 && retryAfter) {
        res.setHeader('Retry-After', retryAfter);
      }
      const mapped = mapGroqStatus(upstreamRes.status);
      sendJson(res, mapped.status, {error: mapped.code});
      return;
    }

    const data = (await upstreamRes.json()) as GroqChatCompletionResponse;
    const rawContent = data.choices?.[0]?.message?.content;
    const reply = typeof rawContent === 'string' ? rawContent.trim() : '';

    if (!reply) {
      sendJson(res, 502, {error: 'empty_response'});
      return;
    }

    const lastUserText = messages[messages.length - 1]?.text ?? '';
    const suggestedScope: AssistantScopeKey | null =
      inferSuggestedScope(lastUserText) ?? inferSuggestedScope(reply);

    sendJson(res, 200, {
      reply,
      ...(suggestedScope ? {suggestedScope} : {}),
    });
  } catch (error) {
    const errName = (error as {name?: string} | null)?.name ?? '';
    if (errName === 'AbortError') {
      sendJson(res, 504, {error: 'timeout'});
      return;
    }
    sendJson(res, 502, {error: 'upstream_error'});
  } finally {
    clearTimeout(timeoutId);
  }
}

export function resetRateLimitsForTest(): void {
  rateBuckets.clear();
}
