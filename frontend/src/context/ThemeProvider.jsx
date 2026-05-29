import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Check local storage first
    const savedTheme = localStorage.getItem('app-theme');
    if (savedTheme === 'theme-dark' || savedTheme === 'theme-light') {
      return savedTheme;
    }
    // Check old style
    if (savedTheme === 'dark') return 'theme-dark';
    if (savedTheme === 'light') return 'theme-light';
    
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'theme-dark';
    }
    return 'theme-light';
  });

  const [systemSync, setSystemSync] = useState(() => {
    return localStorage.getItem('theme-system-sync') === 'true';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (systemSync) {
      const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const activeTheme = isSystemDark ? 'theme-dark' : 'theme-light';
      root.className = activeTheme;
      localStorage.setItem('app-theme', activeTheme);
    } else {
      root.className = theme;
      localStorage.setItem('app-theme', theme);
    }
    localStorage.setItem('theme-system-sync', String(systemSync));
  }, [theme, systemSync]);

  // Listen to system preference changes
  useEffect(() => {
    if (!systemSync) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      const activeTheme = e.matches ? 'theme-dark' : 'theme-light';
      document.documentElement.className = activeTheme;
      localStorage.setItem('app-theme', activeTheme);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [systemSync]);

  const toggleTheme = () => {
    if (systemSync) return;
    setTheme(prevTheme => (prevTheme === 'theme-light' ? 'theme-dark' : 'theme-light'));
  };

  return (
    <ThemeContext.Provider value={{ 
      theme: theme === 'theme-dark' ? 'dark' : 'light', 
      themeClass: theme,
      systemSync, 
      setSystemSync, 
      toggleTheme,
      setTheme: (t) => setTheme(t === 'dark' ? 'theme-dark' : 'theme-light')
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

