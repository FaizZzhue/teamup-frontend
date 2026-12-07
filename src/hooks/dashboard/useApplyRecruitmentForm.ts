import { useState, type FormEvent } from 'react';
import { getErrorMessage } from '@/lib/api-client';
import type { PayloadLamarRekrutmen, PeranDibutuhkan } from '@/types/dashboard/rekrutmen';

interface UseApplyRecruitmentFormParams {
  peranKosong: PeranDibutuhkan[];
  onCancel: () => void;
  onSubmit: (payload: PayloadLamarRekrutmen) => Promise<void>;
}

export function useApplyRecruitmentForm({ peranKosong, onCancel, onSubmit }: UseApplyRecruitmentFormParams) {
  const [peranDilamar, setPeranDilamar] = useState(peranKosong[0]?.namaPeran ?? '');
  const [pesanMotivasi, setPesanMotivasi] = useState('');
  const [tautanPortofolio, setTautanPortofolio] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!peranDilamar) {
      setError('Tidak ada peran yang masih membuka kuota.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({ peranDilamar, pesanMotivasi: pesanMotivasi.trim(), tautanPortofolio: tautanPortofolio.trim() || undefined });
      onCancel();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return { peranDilamar, setPeranDilamar, pesanMotivasi, setPesanMotivasi, tautanPortofolio, setTautanPortofolio, submitting, error, handleSubmit };
}
