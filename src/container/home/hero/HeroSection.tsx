import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LandingNavbar } from '@/components/home/LandingNavbar';
import { LANDING_HERO_IMAGE, LANDING_HERO_PILLARS } from '@/constants/home/landing';
import { HeroMarquee } from '@/container/home/hero/HeroMarquee';
import { HeroStatCard } from '@/container/home/hero/HeroStatCard';
import { useAuth } from '@/hooks/useAuth';

interface HeroSectionProps {
  totalKompetisi: number;
  totalRekrutmen: number;
}

export function HeroSection({ totalKompetisi, totalRekrutmen }: HeroSectionProps) {
  const { pengguna } = useAuth();

  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#101c2c] text-white">
      <div className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-45 mix-blend-luminosity" style={{ backgroundImage: `url(${LANDING_HERO_IMAGE})` }} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,100,148,0.45),rgba(11,17,27,0.88)_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#090d14] via-[#090d14]/70 to-transparent" />

      <LandingNavbar />

      <div className="relative z-10 mx-auto my-auto w-full max-w-[1380px] px-5 py-12 sm:px-10">
        <div className="grid items-start gap-8 md:grid-cols-3">
          {LANDING_HERO_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.kata}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={idx === 1 ? 'md:text-center' : idx === 2 ? 'md:text-right' : ''}
            >
              <h1 className={pillar.sorot ? 'font-display text-5xl font-bold tracking-tight text-primary sm:text-7xl lg:text-[84px]' : 'font-display text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-[84px]'}>
                {pillar.kata}
              </h1>
              <p className="mt-2.5 text-xs text-white/75">{pillar.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-8 sm:mt-24 md:flex-row md:items-end">
          <HeroStatCard totalKompetisi={totalKompetisi} totalRekrutmen={totalRekrutmen} />
          <p className="hidden text-[11px] text-white/60 lg:block">Perjalanan tim kompetisi Anda dimulai di sini</p>
          <Link
            to={pengguna ? '/dashboard' : '/register'}
            className="group inline-flex items-center gap-3 border-b border-primary pb-1.5 font-display text-sm font-bold tracking-wider uppercase text-primary transition-opacity hover:opacity-85"
          >
            <span>{pengguna ? 'BUKA DASHBOARD' : 'GABUNG SEKARANG'}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      <HeroMarquee />
    </section>
  );
}
