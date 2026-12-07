import { useState } from 'react';
import { toast } from 'sonner';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { getErrorMessage } from '@/lib/api-client';
import { kecocokanService } from '@/services/kecocokan-service';
import type { DaftarKecocokan } from '@/types/dashboard/kecocokan';

export function useKecocokanPage() {
  const [notice, setNotice] = useState<string | null>(null);
  const [prosesId, setProsesId] = useState<string | null>(null);

  const query = useAsyncQuery<DaftarKecocokan | null>(
    async () => (await kecocokanService.ambilDaftar()).data,
    null,
    'kecocokan-list',
  );

  async function handleRespon(id: string, status: 'diterima' | 'ditolak', peran?: string) {
    setProsesId(id);
    setNotice(null);
    try {
      const res = await kecocokanService.respon(id, { status, peran });
      setNotice(res.pesan);
      toast.success(res.pesan);
      query.reload();
    } catch (err) {
      const msg = getErrorMessage(err);
      query.setError(msg);
      toast.error(msg);
    } finally {
      setProsesId(null);
    }
  }

  return { ...query, notice, prosesId, handleRespon };
}
