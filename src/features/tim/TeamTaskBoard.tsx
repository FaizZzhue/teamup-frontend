import { Plus, X } from 'lucide-react';
import { useState } from 'react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { OPSI_STATUS_TUGAS } from '@/constants/dashboard/navigation';
import { TaskColumnCard } from '@/features/tim/TaskColumnCard';
import { TaskFormCard } from '@/features/tim/TaskFormCard';
import { useTeamTaskBoard } from '@/hooks/dashboard/useTeamTaskBoard';
import type { AnggotaTim, PayloadTugasTim, StatusTugas, TugasTim } from '@/types/dashboard/tim';

interface TeamTaskBoardProps {
  tugas: TugasTim[];
  anggotaAktif: AnggotaTim[];
  onTambahTugas: (payload: PayloadTugasTim) => Promise<void>;
  onUbahStatusTugas: (idTugas: string, status: StatusTugas) => Promise<void>;
}

export function TeamTaskBoard({ tugas, anggotaAktif, onTambahTugas, onUbahStatusTugas }: TeamTaskBoardProps) {
  const [formOpen, setFormOpen] = useState(false);
  const board = useTeamTaskBoard({ onTambahTugas, onUbahStatusTugas });

  async function handleSubmitForm(e: React.FormEvent) {
    await board.handleTambah(e);
    setFormOpen(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold">Papan Tugas</h2>
        <Button size="sm" variant={formOpen ? 'outline' : 'default'} onClick={() => setFormOpen((v) => !v)}>
          {formOpen ? <><X className="h-3.5 w-3.5" />Tutup</> : <><Plus className="h-3.5 w-3.5" />Tugas Baru</>}
        </Button>
      </div>

      {board.error && <Alert variant="destructive">{board.error}</Alert>}

      {formOpen && (
        <TaskFormCard
          anggotaAktif={anggotaAktif}
          judul={board.judul}
          deskripsi={board.deskripsi}
          ditugaskanKe={board.ditugaskanKe}
          status={board.status}
          tenggat={board.tenggat}
          submitting={board.submitting}
          onJudulChange={board.setJudul}
          onDeskripsiChange={board.setDeskripsi}
          onDitugaskanKeChange={board.setDitugaskanKe}
          onStatusChange={board.setStatus}
          onTenggatChange={board.setTenggat}
          onSubmit={(e) => void handleSubmitForm(e)}
        />
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        {OPSI_STATUS_TUGAS.map((kolom) => (
          <TaskColumnCard
            key={kolom.value}
            status={kolom.value}
            label={kolom.label}
            daftar={tugas.filter((item) => item.status === kolom.value)}
            updatingId={board.updatingId}
            onStatusChange={(idTugas, statusBaru) => void board.handleStatusChange(idTugas, statusBaru)}
          />
        ))}
      </div>
    </div>
  );
}
