import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  isDark: true,
  toggleTheme: () => {},
  setTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('extensionswap_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {}
    // Default to dark theme
    return 'dark';
  });

  const isDark = theme === 'dark';

  useEffect(() => {
    try {
      localStorage.setItem('extensionswap_theme', theme);
    } catch {}

    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.className = "bg-slate-950 text-slate-100 antialiased font-['Plus_Jakarta_Sans','Plus_Jakarta_Sans_Fallback',sans-serif] min-h-screen transition-colors duration-200 selection:bg-indigo-500/30 selection:text-indigo-200";
    } else {
      root.classList.remove('dark');
      document.body.className = "bg-slate-50 text-slate-900 antialiased font-['Plus_Jakarta_Sans','Plus_Jakarta_Sans_Fallback',sans-serif] min-h-screen transition-colors duration-200 selection:bg-indigo-500/20 selection:text-indigo-800";
    }
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const setTheme = (t: Theme) => {
    setThemeState(t);
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
