import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { LANDING_NAV_LINKS } from '@/constants/home/landing';
import { useAuth } from '@/hooks/useAuth';

export function LandingNavbar() {
  const { pengguna } = useAuth();

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-[1380px] items-center justify-between px-5 py-5 text-white sm:px-10">
      <nav className="hidden items-center gap-7 text-xs font-medium text-white/80 md:flex" aria-label="Navigasi landing">
        {LANDING_NAV_LINKS.map((item) =>
          item.href.startsWith('#') ? (
            <a key={item.href} href={item.href} className="transition-colors hover:text-primary">
              {item.label}
            </a>
          ) : (
            <Link key={item.href} to={item.href} className="transition-colors hover:text-primary">
              {item.label}
            </Link>
          ),
        )}
      </nav>

      <Link to="/" className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-white">
        <DotMatrixMark size={18} className="text-primary" />
        <span>TEAMUP CAMPUS</span>
      </Link>

      <div className="flex items-center gap-3">
        <ThemeToggle compact className="h-8 w-8 border-white/20 bg-white/10 text-white hover:bg-white/20" />
        <Link
          to={pengguna ? '/dashboard' : '/login'}
          className="inline-flex items-center gap-1 text-xs font-semibold tracking-wide text-white/90 transition-colors hover:text-primary"
        >
          <span>{pengguna ? 'Dashboard' : 'Masuk'}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
        </Link>
      </div>
    </header>
  );
}
