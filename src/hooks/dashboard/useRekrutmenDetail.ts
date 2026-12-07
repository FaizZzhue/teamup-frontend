import { useState } from 'react';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { getErrorMessage } from '@/lib/api-client';
import { rekrutmenService } from '@/services/rekrutmen-service';
import type { PayloadLamarRekrutmen, Rekrutmen } from '@/types/dashboard/rekrutmen';

export function useRekrutmenDetail(id?: string) {
  const [notice, setNotice] = useState<string | null>(null);
  const [prosesId, setProsesId] = useState<string | null>(null);

  const query = useAsyncQuery<Rekrutmen | null>(
    async () => (await rekrutmenService.ambilDetail(id!)).data,
    null,
    `rekrutmen-detail:${id ?? ''}`,
    Boolean(id),
  );

  async function handleLamar(payload: PayloadLamarRekrutmen) {
    if (!query.data) return;
    await rekrutmenService.lamar(query.data._id, payload);
    setNotice('Lamaran Anda berhasil dikirim ke ketua tim.');
    query.reload();
  }

  async function handleProsesPelamar(idPelamar: string, status: 'diterima' | 'ditolak') {
    if (!query.data) return;
    setProsesId(idPelamar);
    setNotice(null);
    try {
      const res = await rekrutmenService.prosesPelamar(query.data._id, idPelamar, { status });
      setNotice(res.pesan);
      query.reload();
    } catch (err) {
      query.setError(getErrorMessage(err));
    } finally {
      setProsesId(null);
    }
  }

  return { ...query, notice, prosesId, handleLamar, handleProsesPelamar };
}
