import { Bell, UserCircle } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { MENU_MOBILE } from '@/constants/navigation';
import { cn } from '@/lib/utils';
import type { Pengguna } from '@/types/auth';

export function MobileHeader({ pengguna }: { pengguna: Pengguna | null }) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-card/90 px-4 backdrop-blur-md lg:hidden">
      <Link to="/" className="flex items-center gap-2 font-display font-extrabold">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-xs text-white shadow-xs">TU</span>
        <span>TEAMUP</span>
      </Link>
      <div className="flex items-center gap-1.5">
        <ThemeToggle compact className="h-8 w-8" />
        {pengguna ? (
          <>
            <Button asChild variant="ghost" size="icon" aria-label="Notifikasi" className="h-8 w-8">
              <Link to="/notifikasi"><Bell className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Profil" className="h-8 w-8">
              <Link to="/profil"><UserCircle className="h-4 w-4" /></Link>
            </Button>
          </>
        ) : (
          <Button asChild size="sm"><Link to="/login">Masuk</Link></Button>
        )}
      </div>
    </header>
  );
}

export function MobileBottomNav() {
  return (
    <nav aria-label="Navigasi mobile" className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/90 backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-5">
        {MENU_MOBILE.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={Boolean(end)}
            className={({ isActive }) =>
              cn('flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors', isActive ? 'text-primary font-semibold' : 'text-muted-foreground')
            }
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
