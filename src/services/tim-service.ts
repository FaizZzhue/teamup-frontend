import { apiRequest } from '@/lib/api-client';
import type { ResponsApi } from '@/types/api';
import type { PayloadTugasTim, PayloadUbahTugasTim, Tim, TugasTim } from '@/types/dashboard/tim';

export const timService = {
  ambilTimSaya() {
    return apiRequest<ResponsApi<Tim[]>>('/tim/tim-saya');
  },
  ambilDetail(id: string) {
    return apiRequest<ResponsApi<Tim>>(`/tim/${id}`);
  },
  tambahTugas(idTim: string, payload: PayloadTugasTim) {
    return apiRequest<ResponsApi<TugasTim>>(`/tim/${idTim}/tugas`, { method: 'POST', body: payload });
  },
  ubahTugas(idTim: string, idTugas: string, payload: PayloadUbahTugasTim) {
    return apiRequest<ResponsApi<TugasTim>>(`/tim/${idTim}/tugas/${idTugas}`, { method: 'PATCH', body: payload });
  },
};
