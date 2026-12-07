import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { getErrorMessage } from '@/lib/api-client';
import { kompetisiService } from '@/services/kompetisi-service';
import { rekrutmenService } from '@/services/rekrutmen-service';
import type { Kompetisi, PayloadKompetisi } from '@/types/dashboard/kompetisi';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';

interface KompetisiDetailState {
  kompetisi: Kompetisi | null;
  rekrutmenTerkait: Rekrutmen[];
}

export function useKompetisiDetail(id?: string) {
  const navigate = useNavigate();
  const [notice, setNotice] = useState<string | null>(null);

  const query = useAsyncQuery<KompetisiDetailState>(
    async () => {
      const [compRes, recRes] = await Promise.all([kompetisiService.ambilDetail(id!), rekrutmenService.ambilSemua({ kompetisi: id!, status: 'semua', batas: 10 })]);
      return { kompetisi: compRes.data, rekrutmenTerkait: recRes.data };
    },
    { kompetisi: null, rekrutmenTerkait: [] },
    `kompetisi-detail:${id ?? ''}`,
    Boolean(id),
  );

  async function handleToggleSimpan() {
    if (!query.data.kompetisi) return;
    try {
      const res = await kompetisiService.toggleSimpan(query.data.kompetisi._id);
      query.setData((prev) => (prev.kompetisi ? { ...prev, kompetisi: { ...prev.kompetisi, sudahDisimpan: res.data.sudahDisimpan, jumlahSimpan: res.data.jumlahSimpan } } : prev));
      setNotice(res.pesan);
    } catch (err) {
      query.setError(getErrorMessage(err));
    }
  }

  async function handleUbah(payload: PayloadKompetisi) {
    if (!query.data.kompetisi) return;
    const res = await kompetisiService.ubah(query.data.kompetisi._id, payload);
    query.setData((prev) => (prev.kompetisi ? { ...prev, kompetisi: { ...prev.kompetisi, ...res.data } } : prev));
    setNotice('Data kompetisi berhasil diperbarui.');
  }

  async function handleHapus() {
    if (!query.data.kompetisi) return;
    if (!window.confirm(`Hapus kompetisi "${query.data.kompetisi.nama}" secara permanen?`)) return;
    try {
      await kompetisiService.hapus(query.data.kompetisi._id);
      navigate('/kompetisi');
    } catch (err) {
      query.setError(getErrorMessage(err));
    }
  }

  return { ...query, notice, handleToggleSimpan, handleUbah, handleHapus };
}
