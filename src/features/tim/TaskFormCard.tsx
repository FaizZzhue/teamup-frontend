import { Plus } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { OPSI_STATUS_TUGAS } from '@/constants/dashboard/navigation';
import type { AnggotaTim, StatusTugas } from '@/types/dashboard/tim';

interface TaskFormCardProps {
  anggotaAktif: AnggotaTim[];
  judul: string;
  deskripsi: string;
  ditugaskanKe: string;
  status: StatusTugas;
  tenggat: string;
  submitting: boolean;
  onJudulChange: (val: string) => void;
  onDeskripsiChange: (val: string) => void;
  onDitugaskanKeChange: (val: string) => void;
  onStatusChange: (val: StatusTugas) => void;
  onTenggatChange: (val: string) => void;
  onSubmit: (e: FormEvent) => void;
}

export function TaskFormCard({ anggotaAktif, judul, deskripsi, ditugaskanKe, status, tenggat, submitting, onJudulChange, onDeskripsiChange, onDitugaskanKeChange, onStatusChange, onTenggatChange, onSubmit }: TaskFormCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Tambah Tugas Ruang Kerja</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="task-judul">Judul Tugas</Label>
              <Input id="task-judul" required value={judul} onChange={(e) => onJudulChange(e.target.value)} placeholder="Finalisasi integrasi endpoint pesan" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="task-assignee">Ditugaskan Ke</Label>
              <Select id="task-assignee" value={ditugaskanKe} onChange={(e) => onDitugaskanKeChange(e.target.value)}>
                <option value="">-- Belum ditentukan --</option>
                {anggotaAktif.map((a) => {
                  const user = a.pengguna && typeof a.pengguna === 'object' ? a.pengguna : null;
                  const id = user ? user._id : (typeof a.pengguna === 'string' ? a.pengguna : '');
                  if (!id) return null;
                  return <option key={a._id} value={id}>{user ? `${user.namaLengkap} (${a.peran})` : a.peran}</option>;
                })}
              </Select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="task-status">Status Awal</Label>
              <Select id="task-status" value={status} onChange={(e) => onStatusChange(e.target.value as StatusTugas)}>
                {OPSI_STATUS_TUGAS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="task-tenggat">Tenggat (Opsional)</Label>
              <Input id="task-tenggat" type="date" value={tenggat} onChange={(e) => onTenggatChange(e.target.value)} />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="task-desc">Deskripsi (Opsional)</Label>
            <Textarea id="task-desc" value={deskripsi} onChange={(e) => onDeskripsiChange(e.target.value)} placeholder="Detail deliverable atau catatan tugas..." />
          </div>

          <Button type="submit" size="sm" disabled={submitting}>
            <Plus className="h-4 w-4" />
            {submitting ? 'Menambahkan...' : 'Tambah Tugas'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
