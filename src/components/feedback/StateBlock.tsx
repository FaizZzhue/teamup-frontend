import { AlertCircle, Inbox, RotateCcw } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';

export function LoadingState({ label = 'Memuat data...' }: { label?: string }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="space-y-3 rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="h-5 w-24 animate-pulse rounded-full bg-muted" />
              <div className="h-5 w-14 animate-pulse rounded-full bg-muted" />
            </div>
            <div className="h-5 w-3/4 animate-pulse rounded-lg bg-muted" />
            <div className="space-y-2">
              <div className="h-3.5 w-full animate-pulse rounded-md bg-muted/80" />
              <div className="h-3.5 w-2/3 animate-pulse rounded-md bg-muted/80" />
            </div>
            <div className="h-8 w-full animate-pulse rounded-lg bg-muted/60" />
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-red-200 bg-red-50/80 p-8 text-center text-sm text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/20">
        <AlertCircle className="h-5 w-5" />
      </div>
      <p className="max-w-md font-medium">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RotateCcw className="h-3.5 w-3.5" />
          Coba Lagi
        </Button>
      )}
    </div>
  );
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-brand-ink">
        <Inbox className="h-5 w-5" />
      </div>
      <p className="font-display text-base font-bold text-foreground">{title}</p>
      {description && <p className="max-w-md text-xs leading-relaxed text-muted-foreground">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
