import { Link } from 'react-router-dom';
import { BlurText } from '@/components/reactbits/BlurText';

export function AuthShowcasePanel() {
  return (
    <div className="relative hidden overflow-hidden bg-zinc-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

      <Link to="/" className="relative z-10 inline-flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-display text-xs font-extrabold text-white">TU</span>
        <span className="font-display text-base font-extrabold tracking-tight">TEAMUP</span>
      </Link>

      <div className="relative z-10 max-w-md space-y-5">
        <h2 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight">
          <BlurText text="Build winning campus teams." />
        </h2>
        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-zinc-400">
          <span className="text-orange-400">Match</span>
          <span>/</span>
          <span>Compete</span>
          <span>/</span>
          <span>Ship</span>
        </div>
      </div>

      <span className="relative z-10 text-xs text-zinc-600">TEAMUP Platform</span>
    </div>
  );
}
