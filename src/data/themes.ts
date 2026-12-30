import {type Locale} from './routes';

export type ThemeId = 'carbon' | 'midnight' | 'ivory' | 'forest' | 'burgundy';

export const THEME_STORAGE_KEY = 'agency-theme';
export const DEFAULT_THEME_ID: ThemeId = 'carbon';

export interface ThemeCanvasPalette {
  mode: 'dark' | 'light';
  primaryRgb: string;
  secondaryRgb: string;
  inkRgb: string;
  scrimRgb: string;
}

export interface ThemeDefinition {
  id: ThemeId;
  mode: 'dark' | 'light';
  label: Record<Locale, string>;
  /** Preview swatch triad: [canvas, surface, accent]. */
  swatches: [string, string, string];
  themeColor: string;
  canvas: ThemeCanvasPalette;
}

export const THEME_LIST: ThemeDefinition[] = [
  {
    id: 'carbon',
    mode: 'dark',
    label: {
      'es-ES': 'Carbon Cinematic',
      en: 'Carbon Cinematic',
    },
    swatches: ['#060709', '#0E1015', '#4D8DFF'],
    themeColor: '#060709',
    canvas: {
      mode: 'dark',
      primaryRgb: '77, 141, 255',
      secondaryRgb: '139, 107, 255',
      inkRgb: '244, 242, 237',
      scrimRgb: '6, 7, 9',
    },
  },
  {
    id: 'midnight',
    mode: 'dark',
    label: {
      'es-ES': 'Midnight Blue',
      en: 'Midnight Blue',
    },
    swatches: ['#050B16', '#0D192B', '#5AC8E8'],
    themeColor: '#050B16',
    canvas: {
      mode: 'dark',
      primaryRgb: '90, 200, 232',
      secondaryRgb: '125, 162, 200',
      inkRgb: '238, 243, 249',
      scrimRgb: '5, 11, 22',
    },
  },
  {
    id: 'ivory',
    mode: 'light',
    label: {
      'es-ES': 'Editorial Ivory',
      en: 'Editorial Ivory',
    },
    swatches: ['#F5F1E8', '#E8E1D3', '#6A542D'],
    themeColor: '#F5F1E8',
    canvas: {
      mode: 'light',
      primaryRgb: '138, 112, 66',
      secondaryRgb: '176, 152, 110',
      inkRgb: '28, 27, 24',
      scrimRgb: '245, 241, 232',
    },
  },
  {
    id: 'forest',
    mode: 'dark',
    label: {
      'es-ES': 'Forest Green',
      en: 'Forest Green',
    },
    swatches: ['#06110D', '#0F211B', '#84B59A'],
    themeColor: '#06110D',
    canvas: {
      mode: 'dark',
      primaryRgb: '132, 181, 154',
      secondaryRgb: '98, 140, 118',
      inkRgb: '242, 241, 236',
      scrimRgb: '6, 17, 13',
    },
  },
  {
    id: 'burgundy',
    mode: 'dark',
    label: {
      'es-ES': 'Elegant Burgundy',
      en: 'Elegant Burgundy',
    },
    swatches: ['#12060B', '#231018', '#D49AA8'],
    themeColor: '#12060B',
    canvas: {
      mode: 'dark',
      primaryRgb: '212, 154, 168',
      secondaryRgb: '201, 138, 99',
      inkRgb: '246, 239, 242',
      scrimRgb: '18, 6, 11',
    },
  },
];

export const VALID_THEME_IDS: ReadonlySet<string> = new Set(THEME_LIST.map((t) => t.id));

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return Boolean(value && VALID_THEME_IDS.has(value));
}

export function getThemeDefinition(themeId: ThemeId): ThemeDefinition {
  return THEME_LIST.find((theme) => theme.id === themeId) ?? THEME_LIST[0];
}

export function readStoredTheme(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME_ID;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeId(stored)) return stored;
  } catch {
    // Storage unavailable (private mode / restricted sandbox).
  }
  return DEFAULT_THEME_ID;
}

export function persistTheme(themeId: ThemeId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
  } catch {
    // Ignore write errors gracefully.
  }
}

export function applyThemeToDocument(themeId: ThemeId): void {
  if (typeof document === 'undefined') return;
  const def = getThemeDefinition(themeId);
  const root = document.documentElement;
  root.dataset.theme = def.id;
  if (def.mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', def.themeColor);
  }
}
