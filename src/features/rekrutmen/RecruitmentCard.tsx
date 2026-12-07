import { ArrowUpRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';

export function RecruitmentCard({ rekrutmen }: { rekrutmen: Rekrutmen }) {
  const ketua = typeof rekrutmen.ketua === 'object' ? rekrutmen.ketua : null;
  const kompetisi = typeof rekrutmen.kompetisi === 'object' ? rekrutmen.kompetisi : null;
  const totalKuota = rekrutmen.peranDibutuhkan.reduce((acc, r) => acc + r.kuota, 0);
  const totalTerisi = rekrutmen.peranDibutuhkan.reduce((acc, r) => acc + r.terisi, 0);
  const persen = totalKuota > 0 ? Math.min(100, Math.round((totalTerisi / totalKuota) * 100)) : 0;

  return (
    <SpotlightCard className="flex h-full flex-col justify-between p-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Badge variant={rekrutmen.status === 'terbuka' ? 'success' : 'muted'}>{rekrutmen.status}</Badge>
            <Badge variant="outline">{rekrutmen.komitmen}</Badge>
          </div>
          <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">{totalTerisi}/{totalKuota}</span>
        </div>

        <div>
          <Link to={`/rekrutmen/${rekrutmen._id}`} className="font-display line-clamp-2 text-base font-bold tracking-tight transition-colors hover:text-brand-ink">
            {rekrutmen.judul}
          </Link>
          {kompetisi && <p className="mt-0.5 truncate text-xs font-medium text-brand-ink">{kompetisi.nama}</p>}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {rekrutmen.peranDibutuhkan.map((peran) => (
            <Badge key={peran._id || peran.namaPeran} variant="secondary" className="tabular-nums">
              {peran.namaPeran} {peran.terisi}/{peran.kuota}
            </Badge>
          ))}
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${persen}%` }} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3">
        <span className="inline-flex items-center gap-1.5 truncate text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate font-medium text-foreground">{ketua?.namaLengkap ?? 'Mahasiswa'}</span>
        </span>
        <Link to={`/rekrutmen/${rekrutmen._id}`} className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-ink hover:underline">
          Lamar <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </SpotlightCard>
  );
}
