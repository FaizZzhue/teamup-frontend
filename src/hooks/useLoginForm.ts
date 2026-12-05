import { useState, type FormEvent } from 'react';
import { getErrorMessage } from '@/lib/api-client';
import type { PayloadMasuk } from '@/types/auth';

export function useLoginForm(onSubmit: (payload: PayloadMasuk) => Promise<void>) {
  const [email, setEmail] = useState('');
  const [kataSandi, setKataSandi] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({ email: email.trim(), kataSandi });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return { email, setEmail, kataSandi, setKataSandi, submitting, error, handleSubmit };
}
