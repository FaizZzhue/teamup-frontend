import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { getErrorMessage } from '@/lib/api-client';
import { kompetisiService } from '@/services/kompetisi-service';
import type { Kompetisi, PayloadKompetisi } from '@/types/dashboard/kompetisi';

export function useKompetisiList() {
  const [cariInput, setCariInput] = useState('');
  const [filter, setFilter] = useState<{ cari: string; kategori: string; status: 'aktif' | 'arsip' | 'semua'; halaman: number }>({ cari: '', kategori: '', status: 'aktif', halaman: 1 });
  const [notice, setNotice] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const query = useAsyncQuery<{ daftar: Kompetisi[]; totalHalaman: number }>(
    async () => {
      const res = await kompetisiService.ambilSemua({ cari: filter.cari || undefined, kategori: filter.kategori || undefined, status: filter.status, halaman: filter.halaman, batas: 9 });
      return { daftar: res.data, totalHalaman: res.totalHalaman };
    },
    { daftar: [], totalHalaman: 1 },
    `kompetisi:${JSON.stringify(filter)}`,
  );

  function handleCari(e: FormEvent) {
    e.preventDefault();
    setFilter((f) => ({ ...f, cari: cariInput.trim(), halaman: 1 }));
    query.reload();
  }

  async function handleToggleSimpan(id: string) {
    setTogglingId(id);
    setNotice(null);
    try {
      const res = await kompetisiService.toggleSimpan(id);
      query.setData((prev) => ({ ...prev, daftar: prev.daftar.map((item) => (item._id === id ? { ...item, sudahDisimpan: res.data.sudahDisimpan, jumlahSimpan: res.data.jumlahSimpan } : item)) }));
      setNotice(res.pesan);
      toast.success(res.pesan);
    } catch (err) {
      const msg = getErrorMessage(err);
      query.setError(msg);
      toast.error(msg);
    } finally {
      setTogglingId(null);
    }
  }

  async function handleBuatKompetisi(payload: PayloadKompetisi) {
    await kompetisiService.buat(payload);
    setNotice('Kompetisi baru berhasil ditambahkan.');
    toast.success('Kompetisi baru ditambahkan.');
    setFilter((f) => ({ ...f, halaman: 1 }));
    query.reload();
  }

  function handleReset() {
    setCariInput('');
    setFilter({ cari: '', kategori: '', status: 'aktif', halaman: 1 });
  }

  return { ...query, cariInput, setCariInput, filter, setFilter, notice, togglingId, handleCari, handleReset, handleToggleSimpan, handleBuatKompetisi };
}
