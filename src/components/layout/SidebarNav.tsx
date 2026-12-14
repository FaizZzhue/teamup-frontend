import { motion } from 'framer-motion';
import { LogIn, LogOut, ShieldCheck } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';
import { Button } from '@/components/ui/button';
import { MENU_UTAMA } from '@/constants/dashboard/navigation';
import { ambilInisial } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import type { Pengguna } from '@/types/auth';

interface SidebarNavProps {
  pengguna: Pengguna | null;
  collapsed: boolean;
  onLogout: () => void;
}

export function SidebarNav({ pengguna, collapsed, onLogout }: SidebarNavProps) {
  return (
    <aside
      className={cn(
        'hidden h-full shrink-0 flex-col justify-between rounded-[28px] border border-border/80 bg-card shadow-sm transition-[width] duration-200 ease-out lg:flex',
        collapsed ? 'w-[74px] px-2.5 py-4' : 'w-[224px] px-3.5 py-4',
      )}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <Link to="/" className="flex items-center justify-center gap-2 py-1">
          <DotMatrixMark size={20} className="text-brand-ink" />
          {!collapsed && <span className="font-display text-base font-extrabold tracking-tight">TEAMUP</span>}
        </Link>

        <div className={cn('mt-4 flex flex-col items-center text-center', collapsed ? 'mb-3' : 'mb-4')}>
          <div className="relative">
            <div className={cn('flex items-center justify-center rounded-full bg-muted font-display font-bold text-foreground ring-4 ring-background', collapsed ? 'h-10 w-10 text-xs' : 'h-14 w-14 text-base')}>
              {pengguna ? ambilInisial(pengguna.namaLengkap) : 'TU'}
            </div>
            {pengguna && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-primary ring-2 ring-card" />}
          </div>
          {!collapsed && (
            <div className="mt-2 w-full px-1">
              <p className="truncate font-display text-xs font-bold">{pengguna ? pengguna.namaLengkap : 'Pengunjung'}</p>
              <p className="truncate text-[10px] text-muted-foreground">{pengguna ? pengguna.universitas : 'Masuk untuk mulai'}</p>
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Navigasi utama">
          {MENU_UTAMA.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={Boolean(end)}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                cn(
                  'relative flex items-center rounded-xl py-2 text-[13px] font-medium transition-colors',
                  collapsed ? 'justify-center px-2' : 'gap-3 px-3',
                  isActive ? 'font-bold text-primary-foreground' : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="dodo-sidebar-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                    />
                  )}
                  {isActive && !collapsed && <span className="absolute left-0 top-1/2 z-10 h-4 w-1 -translate-y-1/2 rounded-r-full bg-zinc-900" />}
                  <Icon className="relative z-10 h-4 w-4 shrink-0" />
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
                  'relative flex items-center rounded-xl py-2 text-[13px] font-medium transition-colors',
                  collapsed ? 'justify-center px-2' : 'gap-3 px-3',
                  isActive ? 'bg-primary font-bold text-primary-foreground' : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                )
              }
            >
              <ShieldCheck className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Admin</span>}
            </NavLink>
          )}
        </nav>
      </div>

      <div className="mt-3 space-y-2">
        {collapsed ? (
          <div className="flex flex-col items-center gap-2">
            {pengguna ? (
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={onLogout} title="Keluar" aria-label="Keluar">
                <LogOut className="h-4 w-4" />
              </Button>
            ) : (
              <Button asChild size="icon" className="h-8 w-8" title="Masuk"><Link to="/login"><LogIn className="h-4 w-4" /></Link></Button>
            )}
          </div>
        ) : (
          pengguna && (
            <Button variant="ghost" size="sm" className="h-7 w-full text-muted-foreground hover:text-destructive" onClick={onLogout}>
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </Button>
          )
        )}
      </div>
    </aside>
  );
}
