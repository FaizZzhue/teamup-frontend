import { useState, type FormEvent } from 'react';
import { KATEGORI_KOMPETISI_UMUM } from '@/constants/dashboard/navigation';
import { getErrorMessage } from '@/lib/api-client';
import type { Kompetisi, PayloadKompetisi, StatusKompetisi } from '@/types/dashboard/kompetisi';

function toDateInput(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
}

interface UseCompetitionFormParams {
  initialData?: Kompetisi | null;
  onCancel: () => void;
  onSubmit: (payload: PayloadKompetisi) => Promise<void>;
}

export function useCompetitionForm({ initialData, onCancel, onSubmit }: UseCompetitionFormParams) {
  const [nama, setNama] = useState(initialData?.nama ?? '');
  const [penyelenggara, setPenyelenggara] = useState(initialData?.penyelenggara ?? '');
  const [kategori, setKategori] = useState<string>(initialData?.kategori ?? KATEGORI_KOMPETISI_UMUM[0]);
  const [totalHadiah, setTotalHadiah] = useState(initialData?.totalHadiah ?? '');
  const [deskripsi, setDeskripsi] = useState(initialData?.deskripsi ?? '');
  const [tanggalMulaiDaftar, setTanggalMulaiDaftar] = useState(toDateInput(initialData?.tanggalMulaiDaftar));
  const [batasPendaftaran, setBatasPendaftaran] = useState(toDateInput(initialData?.batasPendaftaran));
  const [minimal, setMinimal] = useState(initialData?.ukuranTim.minimal ?? 2);
  const [maksimal, setMaksimal] = useState(initialData?.ukuranTim.maksimal ?? 4);
  const [status, setStatus] = useState<StatusKompetisi>(initialData?.status ?? 'aktif');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (maksimal < minimal) {
      setError('Ukuran tim maksimal tidak boleh lebih kecil dari minimal.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({ nama: nama.trim(), penyelenggara: penyelenggara.trim(), deskripsi: deskripsi.trim(), kategori: kategori.trim(), totalHadiah: totalHadiah.trim(), tanggalMulaiDaftar: tanggalMulaiDaftar ? new Date(tanggalMulaiDaftar).toISOString() : null, batasPendaftaran: new Date(batasPendaftaran).toISOString(), ukuranTim: { minimal: Number(minimal), maksimal: Number(maksimal) }, status });
      onCancel();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return {
    nama, setNama, penyelenggara, setPenyelenggara, kategori, setKategori,
    totalHadiah, setTotalHadiah, deskripsi, setDeskripsi,
    tanggalMulaiDaftar, setTanggalMulaiDaftar, batasPendaftaran, setBatasPendaftaran,
    minimal, setMinimal, maksimal, setMaksimal, status, setStatus,
    submitting, error, handleSubmit,
  };
}
