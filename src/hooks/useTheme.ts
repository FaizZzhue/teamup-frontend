import { useContext } from 'react';
import { ThemeContext } from '@/contexts/theme-context';
import type { ThemeContextValue } from '@/types/theme';

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme harus digunakan di dalam ThemeProvider');
  return ctx;
}
