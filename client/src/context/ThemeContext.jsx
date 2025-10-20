import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ConfigProvider, theme as antdTheme } from 'antd';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';

const STORAGE_KEY = 'preferredThemeMode';

const ThemeContext = createContext({
  mode: 'light',
  toggleTheme: () => {}
});

export const useThemeMode = () => useContext(ThemeContext);

const buildMuiTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: { main: '#3b82f6' },
    background: {
      default: mode === 'dark' ? '#0b0f14' : '#f5f7fa',
      paper: mode === 'dark' ? '#0f141b' : '#ffffff'
    },
    text: {
      primary: mode === 'dark' ? '#e5e7eb' : '#111827',
      secondary: mode === 'dark' ? '#9ca3af' : '#374151'
    }
  },
  shape: { borderRadius: 10 },
  typography: { fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif' }
});

const buildAntdTheme = (mode) => ({
  algorithm: mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
  token: {
    colorPrimary: '#3b82f6',
    colorBgBase: mode === 'dark' ? '#0b0f14' : '#ffffff',
    colorBgLayout: mode === 'dark' ? '#0b0f14' : '#f5f7fa',
    colorTextBase: mode === 'dark' ? '#e5e7eb' : '#111827',
    colorText: mode === 'dark' ? '#e5e7eb' : '#111827',
    colorTextSecondary: mode === 'dark' ? '#9ca3af' : '#4b5563',
    colorBorder: mode === 'dark' ? '#1f2937' : '#e5e7eb',
    borderRadius: 8,
  },
});

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState('light');

  // load preference
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') setMode(saved);
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) setMode('dark');
  }, []);

  const toggleTheme = () => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  };

  const muiTheme = useMemo(() => buildMuiTheme(mode), [mode]);
  const antdCfg = useMemo(() => buildAntdTheme(mode), [mode]);

  const contextValue = useMemo(() => ({ mode, toggleTheme }), [mode]);

  return (
    <ThemeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={muiTheme}>
        <ConfigProvider theme={antdCfg}>
          {children}
        </ConfigProvider>
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};


