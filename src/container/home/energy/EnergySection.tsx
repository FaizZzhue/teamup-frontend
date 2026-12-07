import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';
import { EnergyBackdrop } from '@/container/home/energy/EnergyBackdrop';

export function EnergySection() {
  return (
    <section id="energi" className="relative flex min-h-[76vh] flex-col items-center justify-center overflow-hidden bg-[#0b0c0e] px-5 py-24 text-center text-white">
      <EnergyBackdrop />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center space-y-6">
        <p className="text-[11px] font-medium tracking-wide text-zinc-900/70 sm:text-white/80">
          Dari pencarian keahlian hingga ruang kerja tim — semua dirancang untuk menang.
        </p>

        <DotMatrixMark size={32} className="text-white" />

        <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight uppercase sm:text-5xl">
          RASAKAN ENERGI<br />
          KOLABORASI TIM<br />
          DI TEAMUP
        </h2>

        <p className="max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
          Cepat, terukur, dan kolaboratif. Temukan rekan lintas jurusan, kelola papan tugas, dan diskusikan strategi lomba dalam satu platform terpadu.
        </p>

        <Link
          to="/login"
          className="group mt-2 inline-flex items-center gap-2.5 border-b border-white/60 pb-1.5 font-display text-xs font-bold tracking-wider uppercase text-white transition-colors hover:border-primary hover:text-primary"
        >
          <span>JELAJAHI KOMPETISI</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </section>
  );
}
