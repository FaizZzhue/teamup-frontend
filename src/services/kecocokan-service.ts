import { apiRequest } from '@/lib/api-client';
import type { ResponsApi } from '@/types/api';
import type { DaftarKecocokan, Kecocokan, PayloadResponKecocokan, PayloadUndangKecocokan, StatusKecocokan } from '@/types/dashboard/kecocokan';
import type { Tim } from '@/types/dashboard/tim';

export const kecocokanService = {
  ambilDaftar(query?: { arah?: 'semua' | 'masuk' | 'keluar'; status?: StatusKecocokan | '' }) {
    return apiRequest<ResponsApi<DaftarKecocokan>>('/kecocokan', { query });
  },
  undang(payload: PayloadUndangKecocokan) {
    return apiRequest<ResponsApi<Kecocokan>>('/kecocokan/undang', { method: 'POST', body: payload });
  },
  respon(id: string, payload: PayloadResponKecocokan) {
    return apiRequest<ResponsApi<{ kecocokan: Kecocokan; tim: Tim | null }>>(`/kecocokan/${id}/respon`, { method: 'PATCH', body: payload });
  },
};
