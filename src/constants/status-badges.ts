import type { StatusKecocokan } from '@/types/kecocokan';
import type { StatusPelamar } from '@/types/rekrutmen';
import type { StatusTugas } from '@/types/tim';
import type { BadgeVariant } from '@/types/ui';

export const BADGE_STATUS_TUGAS: Record<StatusTugas, BadgeVariant> = { belum: 'muted', dikerjakan: 'accent', selesai: 'success' };

export const BADGE_STATUS_KEPUTUSAN: Record<StatusPelamar | StatusKecocokan, BadgeVariant> = {
  menunggu: 'accent',
  diterima: 'success',
  ditolak: 'destructive',
};

export const ALERT_STYLES = {
  default: 'border-border bg-card text-foreground',
  destructive: 'border-red-200 bg-red-50 text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300',
} as const;
