import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';

interface HeroStatCardProps {
  totalKompetisi: number;
  totalRekrutmen: number;
}

export function HeroStatCard({ totalKompetisi, totalRekrutmen }: HeroStatCardProps) {
  return (
    <div className="relative w-full max-w-[240px] overflow-hidden rounded-2xl border border-white/15 bg-black/55 p-4 backdrop-blur-md">
      <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-primary/35 blur-2xl" />
      <div className="relative z-10 flex items-start justify-between">
        <p className="text-xs font-semibold leading-snug text-white">
          Campus Hub<br />Aktif Sekarang
        </p>
        <DotMatrixMark size={20} className="text-primary" />
      </div>
      <div className="relative z-10 mt-6 flex items-end justify-between border-t border-white/10 pt-3">
        <div>
          <p className="font-display text-lg font-bold tabular-nums text-white">{totalKompetisi || 1}+</p>
          <p className="text-[10px] text-white/60">Kompetisi Aktif</p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl font-extrabold tabular-nums text-primary">{totalRekrutmen || 3}+</p>
          <p className="text-[10px] text-white/60">Rekrutmen Tim</p>
        </div>
      </div>
    </div>
  );
}
