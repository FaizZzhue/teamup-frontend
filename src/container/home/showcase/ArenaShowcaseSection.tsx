import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';
import { ArenaThumbnailPicker } from '@/container/home/showcase/ArenaThumbnailPicker';
import { useArenaShowcase } from '@/hooks/home/useArenaShowcase';

export function ArenaShowcaseSection() {
  const { activeIdx, setActiveIdx, slide, slides } = useArenaShowcase();

  return (
    <section id="arena" className="relative flex min-h-[78vh] flex-col justify-between overflow-hidden bg-[#0c1622] px-5 py-8 text-white sm:px-10 sm:py-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0.25, scale: 1.03 }}
          animate={{ opacity: 0.55, scale: 1 }}
          exit={{ opacity: 0.2 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d1c2e]/80 via-[#0a1320]/45 to-[#080d14]/90" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase backdrop-blur-xs">
          PILIH RUANG KERJA
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
        </span>

        <p className="font-display text-sm font-bold tracking-[0.22em] uppercase text-white/90">{slide.label}</p>

        <span className="hidden items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-white/75 sm:inline-flex">
          <DotMatrixMark size={16} className="text-primary" />
          TEAMUP CAMPUS
        </span>
      </div>

      <div className="relative z-10 mx-auto my-16 grid w-full max-w-[1380px] grid-cols-2 gap-4 text-center sm:grid-cols-4">
        {slide.kataKunci.map((kata) => (
          <motion.span
            key={`${slide.id}-${kata}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="font-display text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl"
          >
            {kata}
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <Link
          to={slide.to}
          className="group inline-flex items-center gap-3 border-b border-primary pb-1.5 font-display text-sm font-bold tracking-wider uppercase text-primary transition-opacity hover:opacity-85"
        >
          <span>{slide.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        <ArenaThumbnailPicker slides={slides} activeIdx={activeIdx} onSelect={setActiveIdx} />
      </div>
    </section>
  );
}
