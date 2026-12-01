import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark';

type AppState = {
  engineConnected: boolean;
  setEngineConnected: (v: boolean) => void;
  /** Dark palette is not defined in Figma yet — only the toggle state changes. */
  theme: Theme;
  setTheme: (t: Theme) => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [engineConnected, setEngineConnected] = useState(true);
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <AppContext.Provider value={{ engineConnected, setEngineConnected, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
