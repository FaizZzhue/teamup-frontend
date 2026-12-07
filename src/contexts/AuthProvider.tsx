import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AuthContext } from '@/contexts/auth-context';
import { setUnauthorizedHandler } from '@/lib/api-client';
import { clearAuthToken, getAuthToken, setAuthToken } from '@/lib/auth-storage';
import { authService } from '@/services/auth-service';
import type { PayloadDaftar, PayloadMasuk, Pengguna } from '@/types/auth';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [pengguna, setPengguna] = useState<Pengguna | null>(null);
  const [memuatSesi, setMemuatSesi] = useState<boolean>(() => Boolean(getAuthToken()));

  const logout = useCallback(() => {
    clearAuthToken();
    setPengguna(null);
  }, []);

  const muatUlangProfil = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      setPengguna(null);
      setMemuatSesi(false);
      return;
    }

    try {
      const res = await authService.me();
      setPengguna(res.data);
    } catch {
      clearAuthToken();
      setPengguna(null);
    } finally {
      setMemuatSesi(false);
    }
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    const token = getAuthToken();
    if (!token) {
      return () => setUnauthorizedHandler(null);
    }

    let aktif = true;
    async function inisialisasiSesi() {
      try {
        const res = await authService.me();
        if (aktif) setPengguna(res.data);
      } catch {
        clearAuthToken();
        if (aktif) setPengguna(null);
      } finally {
        if (aktif) setMemuatSesi(false);
      }
    }

    void inisialisasiSesi();
    return () => {
      aktif = false;
      setUnauthorizedHandler(null);
    };
  }, [logout]);

  const login = useCallback(async (payload: PayloadMasuk) => {
    const res = await authService.login(payload);
    setAuthToken(res.data.token);
    try {
      const profilRes = await authService.me();
      setPengguna(profilRes.data);
    } catch (err) {
      clearAuthToken();
      throw err;
    }
  }, []);

  const register = useCallback(async (payload: PayloadDaftar) => {
    const res = await authService.register(payload);
    setAuthToken(res.data.token);
    try {
      const profilRes = await authService.me();
      setPengguna(profilRes.data);
    } catch (err) {
      clearAuthToken();
      throw err;
    }
  }, []);

  return (
    <AuthContext.Provider value={{ pengguna, memuatSesi, login, register, logout, muatUlangProfil }}>
      {children}
    </AuthContext.Provider>
  );
}
