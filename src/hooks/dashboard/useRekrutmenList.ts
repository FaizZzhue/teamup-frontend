import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { kompetisiService } from '@/services/kompetisi-service';
import { rekrutmenService } from '@/services/rekrutmen-service';
import type { Kompetisi } from '@/types/dashboard/kompetisi';
import type { PayloadBuatRekrutmen, Rekrutmen, TingkatKomitmen } from '@/types/dashboard/rekrutmen';

export function useRekrutmenList(sudahMasuk: boolean) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cariInput, setCariInput] = useState('');
  const [filter, setFilter] = useState<{ cari: string; kategori: string; komitmen: TingkatKomitmen | ''; status: 'terbuka' | 'ditutup' | 'semua'; halaman: number }>({ cari: '', kategori: '', komitmen: '', status: 'terbuka', halaman: 1 });
  const [notice, setNotice] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(searchParams.get('buat') === '1');
  const defaultKompetisiId = searchParams.get('kompetisi') || undefined;

  const query = useAsyncQuery<{ daftar: Rekrutmen[]; totalHalaman: number }>(
    async () => {
      const res = await rekrutmenService.ambilSemua({ cari: filter.cari || undefined, kategori: filter.kategori || undefined, komitmen: filter.komitmen || undefined, status: filter.status, halaman: filter.halaman, batas: 9 });
      return { daftar: res.data, totalHalaman: res.totalHalaman };
    },
    { daftar: [], totalHalaman: 1 },
    `rekrutmen:${JSON.stringify(filter)}`,
  );

  const kompetisiQuery = useAsyncQuery<Kompetisi[]>(
    async () => (await kompetisiService.ambilSemua({ status: 'aktif', batas: 50 })).data,
    [],
    'kompetisi-opsi-rekrutmen',
    sudahMasuk,
  );

  function handleCari(e: FormEvent) {
    e.preventDefault();
    setFilter((f) => ({ ...f, cari: cariInput.trim(), halaman: 1 }));
    query.reload();
  }

  async function handleBuatRekrutmen(payload: PayloadBuatRekrutmen) {
    const res = await rekrutmenService.buat(payload);
    const msg = `Rekrutmen & tim "${res.data.tim.nama}" berhasil dibuat.`;
    setNotice(msg);
    toast.success(msg);
    if (searchParams.get('buat')) setSearchParams({});
    setFilter((f) => ({ ...f, halaman: 1 }));
    query.reload();
  }

  function handleReset() {
    setCariInput('');
    setFilter({ cari: '', kategori: '', komitmen: '', status: 'terbuka', halaman: 1 });
  }

  return { ...query, daftarKompetisi: kompetisiQuery.data, cariInput, setCariInput, filter, setFilter, notice, createOpen, setCreateOpen, defaultKompetisiId, handleCari, handleReset, handleBuatRekrutmen };
}
