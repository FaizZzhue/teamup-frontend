import { Briefcase, Compass, HeartHandshake, LayoutDashboard, MessageSquare, Trophy, UserCircle, Users } from 'lucide-react';
import type { TingkatKomitmen } from '@/types/dashboard/rekrutmen';
import type { StatusTugas } from '@/types/dashboard/tim';
import type { NavItem } from '@/types/dashboard/ui';

export const MENU_UTAMA: readonly NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/kompetisi', label: 'Kompetisi', icon: Trophy },
  { to: '/rekrutmen', label: 'Rekrutmen', icon: Briefcase },
  { to: '/talenta', label: 'Talenta', icon: Compass },
  { to: '/kecocokan', label: 'Kecocokan', icon: HeartHandshake },
  { to: '/tim', label: 'Tim', icon: Users },
  { to: '/pesan', label: 'Pesan', icon: MessageSquare },
  { to: '/profil', label: 'Profil', icon: UserCircle },
] as const;

export const MENU_MOBILE: readonly NavItem[] = [
  { to: '/dashboard', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/kompetisi', label: 'Lomba', icon: Trophy },
  { to: '/rekrutmen', label: 'Rekrut', icon: Briefcase },
  { to: '/tim', label: 'Tim', icon: Users },
  { to: '/pesan', label: 'Pesan', icon: MessageSquare },
] as const;

export const OPSI_KOMITMEN: readonly TingkatKomitmen[] = ['Rendah', 'Sedang', 'Tinggi', 'Sprint Hackathon'] as const;

export const OPSI_STATUS_TUGAS: ReadonlyArray<{ value: StatusTugas; label: string }> = [
  { value: 'belum', label: 'Belum Dikerjakan' },
  { value: 'dikerjakan', label: 'Sedang Dikerjakan' },
  { value: 'selesai', label: 'Selesai' },
] as const;

export const LABEL_STATUS_TUGAS: Record<StatusTugas, string> = { belum: 'Belum', dikerjakan: 'Dikerjakan', selesai: 'Selesai' };

export const KATEGORI_KOMPETISI_UMUM = ['Hackathon', 'Pengembangan Web', 'AI & Sains Data', 'UI/UX', 'Rencana Bisnis'] as const;

export const HARI_SINGKAT = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] as const;
