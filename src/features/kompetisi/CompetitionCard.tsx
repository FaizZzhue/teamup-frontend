import { ArrowUpRight, Bookmark, Calendar, Trophy, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatTanggal, hitungSisaHari } from '@/lib/formatters';
import type { Kompetisi } from '@/types/dashboard/kompetisi';

interface CompetitionCardProps {
  kompetisi: Kompetisi;
  bisaSimpan: boolean;
  sedangToggleSimpan?: boolean;
  onToggleSimpan?: (id: string) => void;
}

export function CompetitionCard({ kompetisi, bisaSimpan, sedangToggleSimpan, onToggleSimpan }: CompetitionCardProps) {
  return (
    <SpotlightCard className="flex h-full flex-col justify-between p-5">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="secondary">{kompetisi.kategori}</Badge>
            <Badge variant="accent" className="tabular-nums">{hitungSisaHari(kompetisi.batasPendaftaran)}</Badge>
          </div>
          {bisaSimpan && onToggleSimpan && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-full"
              disabled={sedangToggleSimpan}
              aria-label={kompetisi.sudahDisimpan ? 'Hapus simpanan' : 'Simpan'}
              onClick={() => onToggleSimpan(kompetisi._id)}
            >
              <Bookmark className={kompetisi.sudahDisimpan ? 'h-4 w-4 fill-brand-ink text-brand-ink' : 'h-4 w-4 text-muted-foreground'} />
            </Button>
          )}
        </div>

        <div>
          <Link to={`/kompetisi/${kompetisi._id}`} className="font-display line-clamp-2 text-base font-bold tracking-tight transition-colors hover:text-brand-ink">
            {kompetisi.nama}
          </Link>
          <p className="mt-0.5 text-xs text-muted-foreground">{kompetisi.penyelenggara}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            <Trophy className="h-3.5 w-3.5 text-brand-ink" />
            {kompetisi.totalHadiah || '-'}
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Users className="h-3.5 w-3.5" />
            {kompetisi.ukuranTim.minimal}–{kompetisi.ukuranTim.maksimal}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatTanggal(kompetisi.batasPendaftaran)}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3">
        <span className="text-[11px] tabular-nums text-muted-foreground">{kompetisi.jumlahSimpan ?? 0} simpan</span>
        <Link to={`/kompetisi/${kompetisi._id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline">
          Detail <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </SpotlightCard>
  );
}
