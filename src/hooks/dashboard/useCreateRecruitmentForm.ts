import { useState, type FormEvent } from 'react';
import { getErrorMessage } from '@/lib/api-client';
import type { Kompetisi } from '@/types/dashboard/kompetisi';
import type { DraftPeran, PayloadBuatRekrutmen, TingkatKomitmen } from '@/types/dashboard/rekrutmen';

interface UseCreateRecruitmentFormParams {
  daftarKompetisi: Kompetisi[];
  defaultKompetisiId?: string;
  onCancel: () => void;
  onSubmit: (payload: PayloadBuatRekrutmen) => Promise<void>;
}

export function useCreateRecruitmentForm({ daftarKompetisi, defaultKompetisiId, onCancel, onSubmit }: UseCreateRecruitmentFormParams) {
  const [judul, setJudul] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [kompetisi, setKompetisi] = useState(defaultKompetisiId || daftarKompetisi[0]?._id || '');
  const [namaTim, setNamaTim] = useState('');
  const [peranKetua, setPeranKetua] = useState('Ketua Tim');
  const [komitmen, setKomitmen] = useState<TingkatKomitmen>('Sedang');
  const [peranList, setPeranList] = useState<DraftPeran[]>([{ namaPeran: '', keahlian: '', kuota: 1 }]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updatePeran(index: number, patch: Partial<DraftPeran>) {
    setPeranList((prev) => prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)));
  }

  function tambahBarisPeran() {
    setPeranList((prev) => [...prev, { namaPeran: '', keahlian: '', kuota: 1 }]);
  }

  function hapusBarisPeran(index: number) {
    setPeranList((prev) => (prev.length > 1 ? prev.filter((_, idx) => idx !== index) : prev));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!kompetisi) {
      setError('Pilih kompetisi terkait terlebih dahulu.');
      return;
    }

    const peranDibutuhkan = peranList
      .filter((p) => p.namaPeran.trim())
      .map((p) => ({ namaPeran: p.namaPeran.trim(), keahlianDibutuhkan: p.keahlian.split(',').map((s) => s.trim()).filter(Boolean), kuota: Math.max(1, Number(p.kuota) || 1) }));

    if (peranDibutuhkan.length === 0) {
      setError('Tambahkan minimal satu peran yang dibutuhkan.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({ judul: judul.trim(), deskripsi: deskripsi.trim(), kompetisi, peranDibutuhkan, komitmen, namaTim: namaTim.trim() || undefined, peranKetua: peranKetua.trim() || undefined });
      onCancel();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return {
    judul, setJudul, deskripsi, setDeskripsi, kompetisi, setKompetisi,
    namaTim, setNamaTim, peranKetua, setPeranKetua, komitmen, setKomitmen,
    peranList, updatePeran, tambahBarisPeran, hapusBarisPeran,
    submitting, error, handleSubmit,
  };
}
