import { ArrowRight } from 'lucide-react';
import { TalentShowcaseCard } from '@/container/home/talents/TalentShowcaseCard';
import { useTalentShowcase } from '@/hooks/home/useTalentShowcase';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';

export function TalentShowcaseSection({ rekrutmen }: { rekrutmen: Rekrutmen[] }) {
  const { trackRef, cards, scrollNext } = useTalentShowcase(rekrutmen);

  return (
    <section id="talenta" className="bg-[#0b0c0e] px-5 py-16 text-white sm:px-10">
      <div className="mx-auto max-w-[1380px] space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium text-white/55">Rekrutmen &amp; Ketua Tim</p>
            <h2 className="font-display text-xl font-extrabold tracking-tight uppercase sm:text-2xl">BANGUN TIM SEPERTI PRO</h2>
          </div>

          <div className="flex flex-1 items-center gap-4">
            <span className="hidden h-px flex-1 bg-white/15 md:block" />
            <button type="button" onClick={scrollNext} className="inline-flex items-center gap-2.5 text-xs font-medium text-white/80 transition-colors hover:text-primary cursor-pointer">
              <span>Geser Untuk Lihat</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/5 text-primary">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        <div ref={trackRef} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {cards.map((card) => (
            <TalentShowcaseCard key={card.id} card={card} />
          ))}
        </div>

        <div className="flex items-center gap-4 pt-2">
          <span className="h-px flex-1 bg-white/15" />
          <p className="font-display text-sm font-extrabold tracking-wide uppercase text-white sm:text-base">
            BERKOLABORASI SEPERTI JUARA
          </p>
        </div>
      </div>
    </section>
  );
}
