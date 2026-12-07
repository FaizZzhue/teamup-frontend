import { apiRequest } from '@/lib/api-client';
import type { ResponsApi, ResponsPaginasi } from '@/types/api';
import type { PayloadBuatRekrutmen, PayloadLamarRekrutmen, PayloadProsesPelamar, Pelamar, QueryRekrutmen, Rekrutmen } from '@/types/dashboard/rekrutmen';
import type { Tim } from '@/types/dashboard/tim';

export const rekrutmenService = {
  ambilSemua(query?: QueryRekrutmen) {
    return apiRequest<ResponsPaginasi<Rekrutmen>>('/rekrutmen', { query: query ? { ...query } : undefined });
  },
  ambilDetail(id: string) {
    return apiRequest<ResponsApi<Rekrutmen>>(`/rekrutmen/${id}`);
  },
  buat(payload: PayloadBuatRekrutmen) {
    return apiRequest<ResponsApi<{ rekrutmen: Rekrutmen; tim: Tim }>>('/rekrutmen', { method: 'POST', body: payload });
  },
  lamar(id: string, payload: PayloadLamarRekrutmen) {
    return apiRequest<ResponsApi<Pelamar>>(`/rekrutmen/${id}/lamar`, { method: 'POST', body: payload });
  },
  prosesPelamar(id: string, idPelamar: string, payload: PayloadProsesPelamar) {
    return apiRequest<ResponsApi<{ pelamar: Pelamar; statusRekrutmen: Rekrutmen['status']; tim: Tim | null }>>(
      `/rekrutmen/${id}/pelamar/${idPelamar}`,
      { method: 'PATCH', body: payload },
    );
  },
};
