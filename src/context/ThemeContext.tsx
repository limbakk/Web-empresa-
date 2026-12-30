import {createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {
  applyThemeToDocument,
  getThemeDefinition,
  persistTheme,
  readStoredTheme,
  type ThemeDefinition,
  type ThemeId,
} from '../data/themes';

interface ThemeContextValue {
  theme: ThemeId;
  themeMeta: ThemeDefinition;
  setTheme: (next: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({children}: {children: ReactNode}) {
  const [theme, setThemeState] = useState<ThemeId>(() => readStoredTheme());

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  // Keep open tabs synchronized cleanly via storage events
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'agency-theme') {
        const next = readStoredTheme();
        setThemeState(next);
        applyThemeToDocument(next);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
    applyThemeToDocument(next);
    persistTheme(next);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      themeMeta: getThemeDefinition(theme),
      setTheme,
    }),
    [theme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
