import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact = false, className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  if (compact) {
    return (
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={toggleTheme}
        aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
        title={isDark ? 'Mode Terang' : 'Mode Gelap'}
        className={cn('rounded-lg', className)}
      >
        {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-600" />}
      </Button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      className={cn(
        'flex w-full items-center justify-between rounded-lg border border-border bg-muted/60 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted cursor-pointer',
        className,
      )}
    >
      <span className="flex items-center gap-2">
        {isDark ? <Moon className="h-3.5 w-3.5 text-amber-400" /> : <Sun className="h-3.5 w-3.5 text-primary" />}
        <span>{isDark ? 'Mode Gelap' : 'Mode Terang'}</span>
      </span>
      <span className={cn('relative inline-flex h-5 w-9 items-center rounded-full transition-colors', isDark ? 'bg-primary' : 'bg-input')}>
        <span className={cn('inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform', isDark ? 'translate-x-4.5' : 'translate-x-1')} />
      </span>
    </button>
  );
}
