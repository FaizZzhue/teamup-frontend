import { useContext } from 'react';
import { AuthContext } from '@/contexts/auth-context';
import type { AuthContextValue } from '@/types/auth';

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus digunakan di dalam AuthProvider');
  return ctx;
}
