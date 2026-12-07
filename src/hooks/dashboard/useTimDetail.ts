import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { timService } from '@/services/tim-service';
import type { PayloadTugasTim, StatusTugas, Tim } from '@/types/dashboard/tim';

export function useTimDetail(id?: string) {
  const query = useAsyncQuery<Tim | null>(
    async () => (await timService.ambilDetail(id!)).data,
    null,
    `tim-detail:${id ?? ''}`,
    Boolean(id),
  );

  async function handleTambahTugas(payload: PayloadTugasTim) {
    if (!query.data) return;
    const res = await timService.tambahTugas(query.data._id, payload);
    query.setData((prev) => (prev ? { ...prev, tugas: [...prev.tugas, res.data] } : prev));
  }

  async function handleUbahStatusTugas(idTugas: string, status: StatusTugas) {
    if (!query.data) return;
    const res = await timService.ubahTugas(query.data._id, idTugas, { status });
    query.setData((prev) => (prev ? { ...prev, tugas: prev.tugas.map((t) => (t._id === idTugas ? res.data : t)) } : prev));
  }

  return { ...query, handleTambahTugas, handleUbahStatusTugas };
}
