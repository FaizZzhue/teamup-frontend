import { motion } from 'framer-motion';
import { LogIn, LogOut, PanelLeftClose, PanelLeftOpen, ShieldCheck } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { MENU_UTAMA } from '@/constants/navigation';
import { ambilInisial } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import type { Pengguna } from '@/types/auth';

interface SidebarNavProps {
  pengguna: Pengguna | null;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onLogout: () => void;
}

export function SidebarNav({ pengguna, collapsed, onToggleCollapse, onLogout }: SidebarNavProps) {
  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-card/85 backdrop-blur-sm transition-[width] duration-200 ease-out lg:flex',
        collapsed ? 'w-[70px]' : 'w-60',
      )}
    >
      <div className={cn('flex h-15 items-center border-b border-border', collapsed ? 'justify-center px-2' : 'justify-between px-4')}>
        <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary font-display text-xs font-extrabold text-white">TU</span>
          {!collapsed && <span className="font-display text-sm font-extrabold tracking-tight">TEAMUP</span>}
        </Link>
        {!collapsed && (
          <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" onClick={onToggleCollapse} title="Tutup sidebar (Ctrl+B)" aria-label="Tutup sidebar">
            <PanelLeftClose className="h-4 w-4" />
          </Button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-2.5" aria-label="Navigasi utama">
        {MENU_UTAMA.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={Boolean(end)}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              cn(
                'relative flex items-center rounded-lg py-2 text-[13px] font-medium transition-colors',
                collapsed ? 'justify-center px-2' : 'gap-2.5 px-3',
                isActive ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-muted ring-1 ring-border"
                  />
                )}
                <Icon className={cn('relative z-10 h-4 w-4 shrink-0', isActive ? 'text-primary' : '')} />
                {!collapsed && <span className="relative z-10 truncate">{label}</span>}
              </>
            )}
          </NavLink>
        ))}

        {pengguna?.peran === 'admin' && (
          <NavLink
            to="/admin"
            title={collapsed ? 'Admin' : undefined}
            className={({ isActive }) =>
              cn(
                'relative flex items-center rounded-lg py-2 text-[13px] font-medium transition-colors',
                collapsed ? 'justify-center px-2' : 'gap-2.5 px-3',
                isActive ? 'bg-accent text-accent-foreground font-semibold' : 'text-muted-foreground hover:text-foreground',
              )
            }
          >
            <ShieldCheck className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="truncate">Admin</span>}
          </NavLink>
        )}
      </nav>

      <div className={cn('space-y-2.5 border-t border-border', collapsed ? 'flex flex-col items-center p-2.5' : 'p-3')}>
        {collapsed && (
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={onToggleCollapse} title="Buka sidebar (Ctrl+B)" aria-label="Buka sidebar">
            <PanelLeftOpen className="h-4 w-4" />
          </Button>
        )}

        <ThemeToggle compact={collapsed} className={collapsed ? 'h-8 w-8' : undefined} />

        {pengguna ? (
          collapsed ? (
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={onLogout} title="Keluar" aria-label="Keluar">
              <LogOut className="h-4 w-4" />
            </Button>
          ) : (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background/60 p-2">
              <Link to="/profil" className="flex min-w-0 items-center gap-2">
                <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] font-bold text-primary">
                  {ambilInisial(pengguna.namaLengkap)}
                  <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-card" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold">{pengguna.namaLengkap}</p>
                  <p className="truncate text-[11px] capitalize text-muted-foreground">{pengguna.peran}</p>
                </div>
              </Link>
              <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive" onClick={onLogout} aria-label="Keluar" title="Keluar">
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </div>
          )
        ) : collapsed ? (
          <Button asChild size="icon" className="h-8 w-8" title="Masuk">
            <Link to="/login"><LogIn className="h-4 w-4" /></Link>
          </Button>
        ) : (
          <div className="grid grid-cols-2 gap-1.5">
            <Button asChild size="sm"><Link to="/login">Masuk</Link></Button>
            <Button asChild size="sm" variant="outline"><Link to="/register">Daftar</Link></Button>
          </div>
        )}
      </div>
    </aside>
  );
}
