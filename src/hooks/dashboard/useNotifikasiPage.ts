import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { getErrorMessage } from '@/lib/api-client';
import { notifikasiService } from '@/services/notifikasi-service';
import type { Notifikasi } from '@/types/dashboard/komunikasi';

interface NotifikasiState {
  daftar: Notifikasi[];
  belumDibaca: number;
}

export function useNotifikasiPage() {
  const query = useAsyncQuery<NotifikasiState>(
    async () => {
      const res = await notifikasiService.ambilDaftar({ batas: 30 });
      return { daftar: res.data, belumDibaca: res.jumlahBelumDibaca };
    },
    { daftar: [], belumDibaca: 0 },
    'notifikasi-list',
  );

  async function handleBacaSatu(id: string) {
    try {
      await notifikasiService.tandaiDibaca(id);
      query.setData((prev) => ({ daftar: prev.daftar.map((n) => (n._id === id ? { ...n, sudahDibaca: true } : n)), belumDibaca: Math.max(0, prev.belumDibaca - 1) }));
    } catch (err) {
      query.setError(getErrorMessage(err));
    }
  }

  async function handleBacaSemua() {
    try {
      await notifikasiService.tandaiSemuaDibaca();
      query.setData((prev) => ({ daftar: prev.daftar.map((n) => ({ ...n, sudahDibaca: true })), belumDibaca: 0 }));
    } catch (err) {
      query.setError(getErrorMessage(err));
    }
  }

  return { ...query, handleBacaSatu, handleBacaSemua };
}
