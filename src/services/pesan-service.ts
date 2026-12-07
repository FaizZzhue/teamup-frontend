import { apiRequest } from '@/lib/api-client';
import type { ResponsApi } from '@/types/api';
import type { PayloadKirimPesan, Pesan, ResponsPercakapan } from '@/types/dashboard/komunikasi';

export const pesanService = {
  kirim(payload: PayloadKirimPesan) {
    return apiRequest<ResponsApi<Pesan>>('/pesan', { method: 'POST', body: payload });
  },
  ambilPercakapan(idTarget: string, query?: { tipe?: 'pribadi' | 'tim'; halaman?: number; batas?: number }) {
    return apiRequest<ResponsPercakapan>(`/pesan/${idTarget}`, { query });
  },
};
