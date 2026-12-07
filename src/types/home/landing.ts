import type { Kompetisi } from '../dashboard/kompetisi';
import type { Rekrutmen } from '../dashboard/rekrutmen';

export interface LandingNavLink {
  href: string;
  label: string;
}

export interface LandingHeroPillar {
  kata: string;
  sorot?: boolean;
  sub: string;
}

export interface LandingTalentCardItem {
  id: string;
  nama: string;
  peran: string;
  metrikUtama: string;
  labelUtama: string;
  metrikKedua: string;
  labelKedua: string;
  badgeAtas: string;
  badgeBawah: string;
  to: string;
  image: string;
}

export interface LandingArenaSlide {
  id: string;
  label: string;
  kataKunci: readonly [string, string, string, string];
  ctaLabel: string;
  to: string;
  image: string;
}

export interface LandingPreviewData {
  kompetisi: Kompetisi[];
  rekrutmen: Rekrutmen[];
  totalKompetisi: number;
  totalRekrutmen: number;
}
