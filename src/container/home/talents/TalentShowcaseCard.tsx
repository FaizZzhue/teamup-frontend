import { ArrowUpRight, Award, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';
import type { LandingTalentCardItem } from '@/types/home/landing';

export function TalentShowcaseCard({ card }: { card: LandingTalentCardItem }) {
  return (
    <Link
      to={card.to}
      className="group relative flex h-[300px] min-w-[88vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#141a24] p-6 transition-all hover:border-primary/50 sm:min-w-[540px] lg:min-w-[620px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50 transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${card.image})` }} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-slate-900/40" />

      <div className="relative z-10 flex items-start justify-between">
        <DotMatrixMark size={26} className="text-primary" />
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-primary">
          LIHAT DETAIL <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="space-y-2.5 text-[10px] font-semibold text-white/75">
          <div className="flex flex-col items-center gap-0.5 rounded-lg bg-black/40 px-2 py-1.5 backdrop-blur-xs">
            <Award className="h-3.5 w-3.5 text-white" />
            <span>{card.badgeAtas}</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 rounded-lg bg-black/40 px-2 py-1.5 backdrop-blur-xs">
            <Trophy className="h-3.5 w-3.5 text-primary" />
            <span>{card.badgeBawah}</span>
          </div>
        </div>

        <div className="space-y-2 text-right">
          <div>
            <p className="font-display text-2xl font-extrabold tabular-nums text-primary sm:text-3xl">{card.metrikUtama}</p>
            <p className="text-[10px] text-white/65">{card.labelUtama}</p>
          </div>
          <div>
            <p className="font-display text-xl font-extrabold tabular-nums text-primary sm:text-2xl">{card.metrikKedua}</p>
            <p className="text-[10px] text-white/65">{card.labelKedua}</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{card.nama}</p>
          <p className="truncate text-xs text-white/65">{card.peran}</p>
        </div>
        <span className="shrink-0 text-[10px] font-semibold tracking-[0.18em] uppercase text-white/45">TEAMUP CAMPUS</span>
      </div>
    </Link>
  );
}
