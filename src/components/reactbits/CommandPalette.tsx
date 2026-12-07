import { Bell, Moon, Plus, Search, ShieldCheck, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { MENU_UTAMA } from '@/constants/dashboard/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { pengguna } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const q = query.trim().toLowerCase();
  const navItems = MENU_UTAMA.filter((item) => !q || item.label.toLowerCase().includes(q));

  function go(to: string) {
    setQuery('');
    onOpenChange(false);
    navigate(to);
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) setQuery(''); onOpenChange(v); }}>
      <DialogContent className="max-w-md overflow-hidden p-0">
        <DialogTitle className="sr-only">Navigasi Cepat</DialogTitle>
        <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari halaman atau aksi..."
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>

        <div className="max-h-72 space-y-1 overflow-y-auto p-2">
          {navItems.map(({ to, label, icon: Icon }) => (
            <button key={to} type="button" onClick={() => go(to)} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted cursor-pointer">
              <Icon className="h-4 w-4 text-muted-foreground" />
              <span>{label}</span>
            </button>
          ))}
          {pengguna && (!q || 'notifikasi'.includes(q)) && (
            <button type="button" onClick={() => go('/notifikasi')} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted cursor-pointer">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span>Notifikasi</span>
            </button>
          )}
          {pengguna?.peran === 'admin' && (!q || 'admin'.includes(q)) && (
            <button type="button" onClick={() => go('/admin')} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted cursor-pointer">
              <ShieldCheck className="h-4 w-4 text-brand-ink" />
              <span>Panel Admin</span>
            </button>
          )}
          <div className="my-1 border-t border-border" />
          {pengguna && (
            <button type="button" onClick={() => go('/rekrutmen?buat=1')} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-brand-ink transition-colors hover:bg-secondary cursor-pointer">
              <Plus className="h-4 w-4" />
              <span>Buat Rekrutmen Baru</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => { toggleTheme(); onOpenChange(false); }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-muted-foreground" />}
            <span>Ubah ke {theme === 'dark' ? 'White Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
