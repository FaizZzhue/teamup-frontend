import { LANDING_MARQUEE_ITEMS } from '@/constants/home/landing';

export function HeroMarquee() {
  return (
    <div className="relative z-10 overflow-hidden border-t border-white/10 bg-white/10 py-3 backdrop-blur-xs">
      <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap text-xs font-bold tracking-[0.22em] uppercase text-white/40">
        {[...LANDING_MARQUEE_ITEMS, ...LANDING_MARQUEE_ITEMS].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
