import { Link } from 'react-router-dom';
import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';

export function LandingFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#08090c] px-5 py-6 text-xs text-white/55 sm:px-10">
      <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-4 sm:flex-row">
        <Link to="/" className="flex items-center gap-2 font-display font-bold tracking-[0.16em] uppercase text-white">
          <DotMatrixMark size={16} className="text-primary" />
          <span>TEAMUP CAMPUS</span>
        </Link>

        <div className="flex flex-wrap items-center gap-6 font-medium">
          <Link to="/kompetisi" className="transition-colors hover:text-primary">Kompetisi</Link>
          <Link to="/rekrutmen" className="transition-colors hover:text-primary">Rekrutmen</Link>
          <Link to="/dashboard" className="transition-colors hover:text-primary">Dashboard</Link>
          <Link to="/login" className="transition-colors hover:text-primary">Masuk</Link>
        </div>
      </div>
    </footer>
  );
}
