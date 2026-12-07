import { apiRequest } from '@/lib/api-client';
import type { ResponsApi } from '@/types/api';
import type { Notifikasi, ResponsNotifikasi, TipeNotifikasi } from '@/types/dashboard/komunikasi';

export const notifikasiService = {
  ambilDaftar(query?: { hanyaBelumDibaca?: boolean; tipe?: TipeNotifikasi | ''; halaman?: number; batas?: number }) {
    return apiRequest<ResponsNotifikasi>('/notifikasi', { query });
  },
  tandaiDibaca(id: string) {
    return apiRequest<ResponsApi<Notifikasi>>(`/notifikasi/${id}/baca`, { method: 'PATCH' });
  },
  tandaiSemuaDibaca() {
    return apiRequest<ResponsApi<{ jumlahDiubah: number }>>('/notifikasi/baca-semua', { method: 'PATCH' });
  },
};
