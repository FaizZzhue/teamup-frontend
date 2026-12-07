import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '@/lib/api-client';
import type { PayloadTugasTim, StatusTugas } from '@/types/dashboard/tim';

interface UseTeamTaskBoardParams {
  onTambahTugas: (payload: PayloadTugasTim) => Promise<void>;
  onUbahStatusTugas: (idTugas: string, status: StatusTugas) => Promise<void>;
}

export function useTeamTaskBoard({ onTambahTugas, onUbahStatusTugas }: UseTeamTaskBoardParams) {
  const [judul, setJudul] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [ditugaskanKe, setDitugaskanKe] = useState('');
  const [status, setStatus] = useState<StatusTugas>('belum');
  const [tenggat, setTenggat] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleTambah(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onTambahTugas({ judul: judul.trim(), deskripsi: deskripsi.trim() || undefined, ditugaskanKe: ditugaskanKe || null, status, tenggat: tenggat ? new Date(tenggat).toISOString() : null });
      setJudul('');
      setDeskripsi('');
      setDitugaskanKe('');
      setStatus('belum');
      setTenggat('');
      toast.success('Tugas ditambahkan.');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStatusChange(idTugas: string, statusBaru: StatusTugas) {
    setError(null);
    setUpdatingId(idTugas);
    try {
      await onUbahStatusTugas(idTugas, statusBaru);
      toast.success(`Status tugas → ${statusBaru}`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUpdatingId(null);
    }
  }

  return {
    judul, setJudul, deskripsi, setDeskripsi, ditugaskanKe, setDitugaskanKe,
    status, setStatus, tenggat, setTenggat, submitting, updatingId, error,
    handleTambah, handleStatusChange,
  };
}
