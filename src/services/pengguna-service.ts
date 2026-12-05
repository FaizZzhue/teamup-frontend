import { apiRequest } from '@/lib/api-client';
import type { ResponsApi, ResponsPaginasi } from '@/types/api';
import type { PayloadUbahProfil, Pengguna, PeranPengguna, QueryPengguna } from '@/types/auth';

export const penggunaService = {
  ambilSemua(query?: QueryPengguna) {
    return apiRequest<ResponsPaginasi<Pengguna>>('/pengguna', { query: query ? { ...query } : undefined });
  },
  ambilDetail(id: string) {
    return apiRequest<ResponsApi<Pengguna>>(`/pengguna/${id}`);
  },
  ubahProfil(payload: PayloadUbahProfil) {
    return apiRequest<ResponsApi<Pengguna>>('/pengguna/profil', { method: 'PUT', body: payload });
  },
  dukung(id: string, keahlian?: string) {
    return apiRequest<ResponsApi<{ idPengguna: string; namaLengkap: string; keahlianDidukung: string | null; jumlahDukungan: number }>>(
      `/pengguna/${id}/dukung`,
      { method: 'POST', body: keahlian ? { keahlian } : {} },
    );
  },
  ubahPeran(id: string, peran: PeranPengguna) {
    return apiRequest<ResponsApi<Pengguna>>(`/pengguna/${id}/peran`, { method: 'PATCH', body: { peran } });
  },
};
