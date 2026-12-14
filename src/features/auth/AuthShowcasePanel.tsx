import { Link } from 'react-router-dom';
import { BlurText } from '@/components/reactbits/BlurText';
import { CategoryArtwork } from '@/components/reactbits/CategoryArtwork';
import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';

export function AuthShowcasePanel() {
  return (
    <div className="relative hidden overflow-hidden rounded-[28px] border border-border/40 bg-obsidian p-10 text-obsidian-foreground transition-colors lg:flex lg:flex-col lg:justify-between">
      <Link to="/" className="inline-flex items-center gap-2">
        <DotMatrixMark size={20} className="text-primary dark:text-lime-700" />
        <span className="font-display text-base font-extrabold tracking-tight">TEAMUP</span>
      </Link>

      <div className="space-y-6">
        <h2 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight">
          <BlurText text="Bangun tim &" />{' '}
          <span className="text-amber-400 dark:text-amber-600">menang</span>{' '}
          <BlurText text="hari ini." />
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {[0, 1].map((v) => (
            <div key={v} className="rounded-2xl bg-white/95 p-3 shadow-xs dark:bg-zinc-900">
              <CategoryArtwork variant={v} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 text-xs font-semibold text-zinc-400 dark:text-zinc-600">
        <span className="text-primary dark:text-lime-700">Match</span>
        <span>·</span>
        <span>Compete</span>
        <span>·</span>
        <span>Ship</span>
      </div>
    </div>
  );
}
