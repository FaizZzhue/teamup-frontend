import { Award, MessageSquare, ThumbsUp, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScoreRing } from '@/components/reactbits/ScoreRing';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ambilInisial } from '@/lib/formatters';
import type { KandidatTalenta } from '@/types/auth';

interface TalentCardProps {
  kandidat: KandidatTalenta;
  onUndang: (kandidat: KandidatTalenta) => void;
  onDukung: (kandidat: KandidatTalenta) => void;
  sedangDukung?: boolean;
}

export function TalentCard({ kandidat, onUndang, onDukung, sedangDukung }: TalentCardProps) {
  return (
    <SpotlightCard className="flex h-full flex-col justify-between p-5">
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-brand-ink">
              {ambilInisial(kandidat.namaLengkap)}
              {kandidat.tersedia && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-card" />}
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold">{kandidat.namaLengkap}</p>
              <p className="truncate text-xs text-muted-foreground">{kandidat.universitas} · {kandidat.jurusan}</p>
            </div>
          </div>
          <ScoreRing value={kandidat.skorKecocokan} size={42} />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {kandidat.spesialisasi && <Badge variant="accent">{kandidat.spesialisasi}</Badge>}
          <span className="ml-auto inline-flex items-center gap-1 text-[11px] tabular-nums text-muted-foreground">
            <Award className="h-3.5 w-3.5 text-brand-ink" />
            {kandidat.jumlahDukungan}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {kandidat.keahlian.slice(0, 6).map((skill) => {
            const isMatched = kandidat.keahlianCocok.some((m) => m.toLowerCase() === skill.toLowerCase());
            return <Badge key={skill} variant={isMatched ? 'secondary' : 'outline'}>{skill}</Badge>;
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-border/70 pt-3">
        <Button size="sm" className="flex-1" onClick={() => onUndang(kandidat)}>
          <UserPlus className="h-3.5 w-3.5" />
          Undang
        </Button>
        <Button size="sm" variant="outline" disabled={sedangDukung} onClick={() => onDukung(kandidat)} title="Dukung keahlian" aria-label="Dukung keahlian">
          <ThumbsUp className="h-3.5 w-3.5" />
        </Button>
        <Button asChild size="sm" variant="outline" title="Kirim pesan" aria-label="Kirim pesan">
          <Link to={`/pesan?target=${kandidat._id}&tipe=pribadi`}><MessageSquare className="h-3.5 w-3.5" /></Link>
        </Button>
      </div>
    </SpotlightCard>
  );
}
