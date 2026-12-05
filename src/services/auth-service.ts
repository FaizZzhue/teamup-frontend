import { apiRequest } from '@/lib/api-client';
import type { ResponsApi } from '@/types/api';
import type { DataAutentikasi, PayloadDaftar, PayloadMasuk, Pengguna } from '@/types/auth';

export const authService = {
  register(payload: PayloadDaftar) {
    return apiRequest<ResponsApi<DataAutentikasi>>('/auth/register', { method: 'POST', body: payload, auth: false });
  },
  login(payload: PayloadMasuk) {
    return apiRequest<ResponsApi<DataAutentikasi>>('/auth/login', { method: 'POST', body: payload, auth: false });
  },
  me() {
    return apiRequest<ResponsApi<Pengguna>>('/auth/me');
  },
};
