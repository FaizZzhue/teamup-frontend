import type { LucideIcon } from 'lucide-react';
import type { Kecocokan } from './kecocokan';
import type { Kompetisi } from './kompetisi';
import type { Notifikasi } from './komunikasi';
import type { Rekrutmen } from './rekrutmen';
import type { Tim } from './tim';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

export type BadgeVariant = 'default' | 'secondary' | 'accent' | 'outline' | 'success' | 'destructive' | 'muted';

export interface ProfileFeedback {
  type: 'success' | 'destructive';
  text: string;
}

export interface DashboardData {
  kompetisi: Kompetisi[];
  rekrutmen: Rekrutmen[];
  tim: Tim[];
  undanganMasuk: number;
  undanganTerbaru: Kecocokan | null;
  notifikasiBelumDibaca: number;
  notifikasiTerbaru: Notifikasi | null;
}
