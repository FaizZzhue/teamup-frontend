import { useState, type FormEvent } from 'react';
import { getErrorMessage } from '@/lib/api-client';

export function useChatWindow(onKirim: (isi: string) => Promise<void>) {
  const [isi, setIsi] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isi.trim()) return;
    setError(null);
    setSending(true);
    try {
      await onKirim(isi.trim());
      setIsi('');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  }

  return { isi, setIsi, sending, error, handleSubmit };
}
