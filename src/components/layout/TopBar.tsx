import { Bell, PanelLeftClose, PanelLeftOpen, Plus, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { MENU_UTAMA } from '@/constants/navigation';
import type { Pengguna } from '@/types/auth';

function ambilJudulHalaman(pathname: string): string {
  if (pathname === '/') return 'Dashboard';
  if (pathname.startsWith('/admin')) return 'Admin';
  const match = MENU_UTAMA.find((item) => item.to !== '/' && pathname.startsWith(item.to));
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

  return (
    <header className="sticky top-0 z-20 hidden h-15 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-md lg:flex">
      <div className="flex items-center gap-2.5">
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

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenCommand}
          className="flex h-8.5 w-52 items-center justify-between rounded-lg border border-border bg-card px-2.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <Search className="h-3.5 w-3.5" />
            Cari cepat...
          </span>
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium">Ctrl K</kbd>
        </button>

        {pengguna && (
          <>
            <Button asChild size="sm">
              <Link to="/rekrutmen?buat=1">
                <Plus className="h-3.5 w-3.5" />
                Rekrutmen
              </Link>
            </Button>
            <Button asChild variant="outline" size="icon" aria-label="Notifikasi" className="h-8.5 w-8.5">
              <Link to="/notifikasi"><Bell className="h-4 w-4" /></Link>
            </Button>
          </>
        )}
        <ThemeToggle compact className="h-8.5 w-8.5" />
      </div>
    </header>
  );
}
