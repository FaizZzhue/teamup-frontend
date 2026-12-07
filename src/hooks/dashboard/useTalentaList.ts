import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { getErrorMessage } from '@/lib/api-client';
import { kecocokanService } from '@/services/kecocokan-service';
import { penggunaService } from '@/services/pengguna-service';
import { rekrutmenService } from '@/services/rekrutmen-service';
import { talentaService } from '@/services/talenta-service';
import { timService } from '@/services/tim-service';
import type { KandidatTalenta } from '@/types/auth';
import type { PayloadUndangKecocokan } from '@/types/dashboard/kecocokan';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';
import type { Tim } from '@/types/dashboard/tim';

export function useTalentaList(idPengguna?: string) {
  const [cariInput, setCariInput] = useState('');
  const [keahlianInput, setKeahlianInput] = useState('');
  const [universitasInput, setUniversitasInput] = useState('');
  const [skorMinimalInput, setSkorMinimalInput] = useState('');
  const [filter, setFilter] = useState({ cari: '', keahlian: '', universitas: '', skorMinimal: '', hanyaTersedia: true, halaman: 1 });
  const [notice, setNotice] = useState<string | null>(null);
  const [dukungId, setDukungId] = useState<string | null>(null);
  const [selectedKandidat, setSelectedKandidat] = useState<KandidatTalenta | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);

  const query = useAsyncQuery<{ daftar: KandidatTalenta[]; totalHalaman: number }>(
    async () => {
      const res = await talentaService.temukan({ cari: filter.cari || undefined, keahlian: filter.keahlian || undefined, universitas: filter.universitas || undefined, hanyaTersedia: filter.hanyaTersedia, skorMinimal: filter.skorMinimal ? Number(filter.skorMinimal) : undefined, halaman: filter.halaman, batas: 9 });
      return { daftar: res.data, totalHalaman: res.totalHalaman };
    },
    { daftar: [], totalHalaman: 1 },
    `talenta:${JSON.stringify(filter)}`,
  );

  const konteksKetua = useAsyncQuery<{ timKetua: Tim[]; rekrutmenKetua: Rekrutmen[] }>(
    async () => {
      const [timRes, recRes] = await Promise.all([timService.ambilTimSaya(), rekrutmenService.ambilSemua({ status: 'terbuka', batas: 50 })]);
      return {
        timKetua: timRes.data.filter((t) => (t.ketua && typeof t.ketua === 'object' ? t.ketua._id : t.ketua) === idPengguna),
        rekrutmenKetua: recRes.data.filter((r) => (r.ketua && typeof r.ketua === 'object' ? r.ketua._id : r.ketua) === idPengguna),
      };
    },
    { timKetua: [], rekrutmenKetua: [] },
    `talenta-ketua:${idPengguna ?? ''}`,
    Boolean(idPengguna),
  );

  function handleFilter(e: FormEvent) {
    e.preventDefault();
    setFilter((f) => ({ ...f, cari: cariInput.trim(), keahlian: keahlianInput.trim(), universitas: universitasInput.trim(), skorMinimal: skorMinimalInput.trim(), halaman: 1 }));
    query.reload();
  }

  async function handleDukung(kandidat: KandidatTalenta) {
    setDukungId(kandidat._id);
    setNotice(null);
    try {
      const res = await penggunaService.dukung(kandidat._id, kandidat.keahlian[0]);
      query.setData((prev) => ({ ...prev, daftar: prev.daftar.map((item) => (item._id === kandidat._id ? { ...item, jumlahDukungan: res.data.jumlahDukungan } : item)) }));
      setNotice(res.pesan);
      toast.success(res.pesan);
    } catch (err) {
      const msg = getErrorMessage(err);
      query.setError(msg);
      toast.error(msg);
    } finally {
      setDukungId(null);
    }
  }

  async function handleKirimUndangan(payload: PayloadUndangKecocokan) {
    await kecocokanService.undang(payload);
    const msg = `Undangan dikirim ke ${selectedKandidat?.namaLengkap ?? 'kandidat'}.`;
    setNotice(msg);
    toast.success(msg);
  }

  function handleReset() {
    setCariInput('');
    setKeahlianInput('');
    setUniversitasInput('');
    setSkorMinimalInput('');
    setFilter({ cari: '', keahlian: '', universitas: '', skorMinimal: '', hanyaTersedia: true, halaman: 1 });
  }

  return {
    ...query,
    timKetua: konteksKetua.data.timKetua,
    rekrutmenKetua: konteksKetua.data.rekrutmenKetua,
    cariInput, setCariInput, keahlianInput, setKeahlianInput,
    universitasInput, setUniversitasInput, skorMinimalInput, setSkorMinimalInput,
    filter, setFilter, notice, dukungId,
    selectedKandidat, setSelectedKandidat, inviteOpen, setInviteOpen,
    handleFilter, handleReset, handleDukung, handleKirimUndangan,
  };
}
