import { useState, type FormEvent } from 'react';
import { getErrorMessage } from '@/lib/api-client';
import type { PayloadDaftar } from '@/types/auth';

export function useRegisterForm(onSubmit: (payload: PayloadDaftar) => Promise<void>) {
  const [namaLengkap, setNamaLengkap] = useState('');
  const [email, setEmail] = useState('');
  const [kataSandi, setKataSandi] = useState('');
  const [universitas, setUniversitas] = useState('');
  const [fakultas, setFakultas] = useState('');
  const [jurusan, setJurusan] = useState('');
  const [spesialisasi, setSpesialisasi] = useState('');
  const [keahlianInput, setKeahlianInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (kataSandi.length < 8) {
      setError('Kata sandi minimal 8 karakter.');
      return;
    }

    const keahlian = keahlianInput.split(',').map((item) => item.trim()).filter(Boolean);
    setSubmitting(true);
    try {
      await onSubmit({ namaLengkap: namaLengkap.trim(), email: email.trim(), kataSandi, universitas: universitas.trim(), fakultas: fakultas.trim(), jurusan: jurusan.trim(), spesialisasi: spesialisasi.trim() || undefined, keahlian: keahlian.length > 0 ? keahlian : undefined });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return {
    namaLengkap, setNamaLengkap, email, setEmail, kataSandi, setKataSandi,
    universitas, setUniversitas, fakultas, setFakultas, jurusan, setJurusan,
    spesialisasi, setSpesialisasi, keahlianInput, setKeahlianInput,
    submitting, error, handleSubmit,
  };
}
