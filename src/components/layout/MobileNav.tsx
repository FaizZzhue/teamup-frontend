import { motion } from 'framer-motion';
import { Bell, LogOut, Search, UserCircle } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { UserAvatar } from '@/components/ui/user-avatar';
import { MENU_MOBILE } from '@/constants/dashboard/navigation';
import { cn } from '@/lib/utils';
import type { Pengguna } from '@/types/auth';

interface MobileHeaderProps {
  pengguna: Pengguna | null;
  onOpenCommand: () => void;
  onLogout: () => void;
}

export function MobileHeader({ pengguna, onOpenCommand, onLogout }: MobileHeaderProps) {
  const { pathname } = useLocation();
  const diNotifikasi = pathname.startsWith('/notifikasi');
  const diProfil = pathname.startsWith('/profil');

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-card/95 px-4 backdrop-blur-md lg:hidden">
      <Link to="/" className="flex items-center gap-2 font-display font-extrabold">
        <DotMatrixMark size={20} className="text-brand-ink" />
        <span>TEAMUP</span>
      </Link>
      <div className="flex items-center gap-1.5">
        <Button type="button" variant="ghost" size="icon" aria-label="Cari" className="h-8 w-8 rounded-full" onClick={onOpenCommand}>
          <Search className="h-4 w-4" />
        </Button>
        <ThemeToggle compact className="h-8 w-8" />
        {pengguna ? (
          <>
            <Button asChild variant="ghost" size="icon" aria-label="Notifikasi" className={cn('h-8 w-8 rounded-full', diNotifikasi ? 'bg-primary text-primary-foreground' : '')}>
              <Link to="/notifikasi"><Bell className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Profil" className={cn('h-8 w-8 overflow-hidden rounded-full', diProfil ? 'ring-2 ring-primary' : '')}>
              <Link to="/profil">
                {pengguna.fotoProfil ? <UserAvatar src={pengguna.fotoProfil} nama={pengguna.namaLengkap} className="h-7 w-7 text-[10px]" /> : <UserCircle className="h-4 w-4" />}
              </Link>
            </Button>
            <Button type="button" variant="ghost" size="icon" aria-label="Keluar" className="h-8 w-8 rounded-full text-muted-foreground hover:text-destructive" onClick={onLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </>
        ) : (
          <Button asChild variant="dark" size="sm"><Link to="/login">Masuk</Link></Button>
        )}
      </div>
    </header>
  );
}

export function MobileBottomNav() {
  return (
    <nav aria-label="Navigasi mobile" className="fixed inset-x-0 bottom-0 z-30 px-3 pb-3 pt-1 lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 items-end rounded-[26px] bg-obsidian px-2 py-2 text-obsidian-foreground/60 shadow-xl shadow-black/25">
        {MENU_MOBILE.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={Boolean(end)} className="relative flex flex-col items-center justify-end pb-0.5 pt-1">
            {({ isActive }) => (
              <>
                <div className="relative flex h-9 items-center justify-center">
                  {isActive ? (
                    <motion.span
                      layoutId="mobile-notched-fab"
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      className="flex h-12 w-12 -translate-y-4 items-center justify-center rounded-full bg-primary text-primary-foreground ring-[6px] ring-background shadow-md"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full text-obsidian-foreground/60 transition-colors hover:text-obsidian-foreground">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                  )}
                </div>
                <span className={cn('text-[10px] font-semibold tracking-tight transition-colors', isActive ? 'text-primary dark:text-lime-700' : 'text-obsidian-foreground/65')}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
