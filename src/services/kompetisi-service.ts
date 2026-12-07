import { apiRequest } from '@/lib/api-client';
import type { ResponsApi, ResponsPaginasi } from '@/types/api';
import type { Kompetisi, PayloadKompetisi, QueryKompetisi } from '@/types/dashboard/kompetisi';

export const kompetisiService = {
  ambilSemua(query?: QueryKompetisi) {
    return apiRequest<ResponsPaginasi<Kompetisi>>('/kompetisi', { query: query ? { ...query } : undefined });
  },
  ambilDetail(id: string) {
    return apiRequest<ResponsApi<Kompetisi>>(`/kompetisi/${id}`);
  },
  buat(payload: PayloadKompetisi) {
    return apiRequest<ResponsApi<Kompetisi>>('/kompetisi', { method: 'POST', body: payload });
  },
  ubah(id: string, payload: Partial<PayloadKompetisi>) {
    return apiRequest<ResponsApi<Kompetisi>>(`/kompetisi/${id}`, { method: 'PUT', body: payload });
  },
  hapus(id: string) {
    return apiRequest<void>(`/kompetisi/${id}`, { method: 'DELETE' });
  },
  toggleSimpan(id: string) {
    return apiRequest<ResponsApi<{ idKompetisi: string; sudahDisimpan: boolean; jumlahSimpan: number }>>(
      `/kompetisi/${id}/simpan`,
      { method: 'POST' },
    );
  },
};
