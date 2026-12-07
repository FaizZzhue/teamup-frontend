import { Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import { LABEL_STATUS_TUGAS, OPSI_STATUS_TUGAS } from '@/constants/dashboard/navigation';
import { BADGE_STATUS_TUGAS } from '@/constants/dashboard/status-badges';
import { formatTanggal } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import type { StatusTugas, TugasTim } from '@/types/dashboard/tim';

interface TaskColumnCardProps {
  status: StatusTugas;
  label: string;
  daftar: TugasTim[];
  updatingId: string | null;
  onStatusChange: (idTugas: string, statusBaru: StatusTugas) => void;
}

export function TaskColumnCard({ status, label, daftar, updatingId, onStatusChange }: TaskColumnCardProps) {
  const dotClass = status === 'selesai' ? 'bg-emerald-500' : status === 'dikerjakan' ? 'bg-amber-500' : 'bg-slate-400';

  return (
    <div className="space-y-3 rounded-2xl border border-border bg-muted/40 p-4">
      <div className="flex items-center justify-between">
        <h4 className="flex items-center gap-2 font-display text-sm font-bold">
          <span className={cn('h-2.5 w-2.5 rounded-full', dotClass)} />
          {label}
        </h4>
        <Badge variant={BADGE_STATUS_TUGAS[status]} className="tabular-nums">{daftar.length}</Badge>
      </div>

      {daftar.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border bg-card/70 py-8 text-center text-xs text-muted-foreground">
          Tidak ada tugas berstatus {LABEL_STATUS_TUGAS[status].toLowerCase()}.
        </p>
      ) : (
        <div className="space-y-2.5">
          {daftar.map((item) => {
            const pic = typeof item.ditugaskanKe === 'object' && item.ditugaskanKe ? item.ditugaskanKe : null;
            return (
              <Card key={item._id} className="hover:border-primary/40">
                <CardContent className="space-y-2.5 p-3.5">
                  <p className="text-sm font-semibold">{item.judul}</p>
                  {item.deskripsi && <p className="text-xs leading-relaxed text-muted-foreground">{item.deskripsi}</p>}
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-muted-foreground">
                    <span>PIC: <strong className="text-foreground">{pic?.namaLengkap ?? 'Belum ditugaskan'}</strong></span>
                    {item.tenggat && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-brand-ink" />
                        {formatTanggal(item.tenggat)}
                      </span>
                    )}
                  </div>
                  <Select
                    aria-label={`Ubah status tugas ${item.judul}`}
                    className="h-8 text-xs"
                    value={item.status}
                    disabled={updatingId === item._id}
                    onChange={(e) => onStatusChange(item._id, e.target.value as StatusTugas)}
                  >
                    {OPSI_STATUS_TUGAS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                  </Select>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
