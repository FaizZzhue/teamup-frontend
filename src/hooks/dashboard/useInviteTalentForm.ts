import { useState, type FormEvent } from 'react';
import { getErrorMessage } from '@/lib/api-client';
import type { KandidatTalenta } from '@/types/auth';
import type { PayloadUndangKecocokan } from '@/types/dashboard/kecocokan';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';
import type { Tim } from '@/types/dashboard/tim';

interface UseInviteTalentFormParams {
  kandidat: KandidatTalenta;
  timSayaSebagaiKetua: Tim[];
  rekrutmenSaya: Rekrutmen[];
  onCancel: () => void;
  onSubmit: (payload: PayloadUndangKecocokan) => Promise<void>;
}

export function useInviteTalentForm({ kandidat, timSayaSebagaiKetua, rekrutmenSaya, onCancel, onSubmit }: UseInviteTalentFormParams) {
  const [idTim, setIdTim] = useState(timSayaSebagaiKetua[0]?._id ?? '');
  const [idRekrutmen, setIdRekrutmen] = useState(rekrutmenSaya[0]?._id ?? '');
  const [pesan, setPesan] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    // Sesuai kontrak BE: minimal salah satu dari idTim atau idRekrutmen wajib diisi
    if (!idTim && !idRekrutmen) {
      setError('Anda harus memilih minimal satu Tim atau Rekrutmen yang Anda ketuai sebelum mengirim undangan.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({ idPenerima: kandidat._id, idTim: idTim || undefined, idRekrutmen: idRekrutmen || undefined, pesan: pesan.trim() || undefined });
      onCancel();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return { idTim, setIdTim, idRekrutmen, setIdRekrutmen, pesan, setPesan, submitting, error, handleSubmit };
}
