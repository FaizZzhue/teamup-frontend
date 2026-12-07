import { ArrowUpRight, MessageSquare, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ambilInisial } from '@/lib/formatters';
import type { Tim } from '@/types/dashboard/tim';

interface TeamCardProps {
  tim: Tim;
  idPenggunaAktif?: string;
}

export function TeamCard({ tim, idPenggunaAktif }: TeamCardProps) {
  const ketua = typeof tim.ketua === 'object' ? tim.ketua : null;
  const idKetua = ketua ? ketua._id : tim.ketua;
  const kompetisi = typeof tim.kompetisi === 'object' ? tim.kompetisi : null;
  const anggotaAktif = tim.anggota.filter((a) => a.status === 'aktif');
  const tugasSelesai = tim.tugas.filter((t) => t.status === 'selesai').length;
  const persenTugas = tim.tugas.length > 0 ? Math.round((tugasSelesai / tim.tugas.length) * 100) : 0;

  return (
    <SpotlightCard className="flex flex-col justify-between p-5">
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link to={`/tim/${tim._id}`} className="font-display text-lg font-bold tracking-tight transition-colors hover:text-brand-ink">
              {tim.nama}
            </Link>
            {kompetisi && (
              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-brand-ink">
                <Trophy className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{kompetisi.nama}</span>
              </p>
            )}
          </div>
          {idPenggunaAktif === idKetua && <Badge variant="secondary">Ketua</Badge>}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Progres Tugas</span>
            <span className="font-semibold tabular-nums text-foreground">{tugasSelesai}/{tim.tugas.length} ({persenTugas}%)</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${persenTugas}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/70 pt-3.5">
        <div className="flex -space-x-2">
          {anggotaAktif.slice(0, 4).map((a) => {
            const user = typeof a.pengguna === 'object' ? a.pengguna : null;
            return (
              <span key={a._id} title={user?.namaLengkap ?? a.peran} className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-brand-ink ring-2 ring-card">
                {ambilInisial(user?.namaLengkap)}
              </span>
            );
          })}
          {anggotaAktif.length > 4 && (
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground ring-2 ring-card">
              +{anggotaAktif.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <Button asChild variant="outline" size="icon" className="h-8 w-8" title="Obrolan tim" aria-label="Obrolan tim">
            <Link to={`/pesan?target=${tim._id}&tipe=tim`}><MessageSquare className="h-3.5 w-3.5" /></Link>
          </Button>
          <Button asChild size="sm">
            <Link to={`/tim/${tim._id}`}>Buka <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </Button>
        </div>
      </div>
    </SpotlightCard>
  );
}
