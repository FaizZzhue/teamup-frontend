import { Bell, PanelLeftClose, PanelLeftOpen, Plus, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { MENU_UTAMA } from '@/constants/dashboard/navigation';
import { cn } from '@/lib/utils';
import type { Pengguna } from '@/types/auth';

function ambilJudulHalaman(pathname: string): string {
  if (pathname === '/' || pathname.startsWith('/dashboard')) return 'Dashboard';
  if (pathname.startsWith('/notifikasi')) return 'Notifikasi';
  if (pathname.startsWith('/admin')) return 'Admin';
  const match = MENU_UTAMA.find((item) => pathname.startsWith(item.to));
  return match ? match.label : 'TEAMUP';
}

interface TopBarProps {
  pengguna: Pengguna | null;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenCommand: () => void;
}

export function TopBar({ pengguna, sidebarCollapsed, onToggleSidebar, onOpenCommand }: TopBarProps) {
  const { pathname } = useLocation();
  const judul = ambilJudulHalaman(pathname);
  const diNotifikasi = pathname.startsWith('/notifikasi');

  return (
    <header className="z-20 hidden shrink-0 items-center justify-between gap-3 border-b border-border/70 bg-card/90 px-6 py-3.5 backdrop-blur-md lg:flex">
      <div className="flex shrink-0 items-center gap-2.5">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground"
          onClick={onToggleSidebar}
          title={sidebarCollapsed ? 'Buka sidebar (Ctrl+B)' : 'Tutup sidebar (Ctrl+B)'}
          aria-label={sidebarCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}
        >
          {sidebarCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
        <span className="h-4 w-px bg-border" />
        <span className="font-display text-sm font-bold tracking-tight text-foreground">{judul}</span>
      </div>

      <button
        type="button"
        onClick={onOpenCommand}
        className="flex h-9 min-w-0 max-w-xs flex-1 items-center justify-between gap-2 rounded-xl border border-border bg-background/80 px-3 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground cursor-pointer"
      >
        <span className="inline-flex min-w-0 items-center gap-2">
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Cari halaman atau perintah...</span>
        </span>
        <kbd className="hidden shrink-0 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium xl:inline">Ctrl K</kbd>
      </button>

      <div className="flex shrink-0 items-center gap-2.5">
        <ThemeToggle />

        {pengguna && (
          <Button
            asChild
            variant="ghost"
            size="icon"
            aria-label="Notifikasi"
            title="Notifikasi"
            className={cn('h-8.5 w-8.5 rounded-full', diNotifikasi ? 'bg-primary text-primary-foreground' : 'text-muted-foreground')}
          >
            <Link to="/notifikasi"><Bell className="h-4 w-4" /></Link>
          </Button>
        )}

        <Button asChild variant="dark" size="sm" className="rounded-xl px-4">
          <Link to={pengguna ? '/rekrutmen?buat=1' : '/login'}>
            {pengguna ? <><Plus className="h-3.5 w-3.5" />Buat Rekrutmen</> : 'Masuk'}
          </Link>
        </Button>
      </div>
    </header>
  );
}
