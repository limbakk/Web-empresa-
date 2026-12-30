import type {IncomingMessage, ServerResponse} from 'node:http';
import {handleAssistantRequest} from '../server/assistantHandler';

/**
 * Vercel Serverless Function entrypoint for /api/assistant.
 * All credentials, gating flags, and validation live strictly server-side.
 */
export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  await handleAssistantRequest(req, res);
}
