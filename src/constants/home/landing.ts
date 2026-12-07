import type { LandingArenaSlide, LandingHeroPillar, LandingNavLink, LandingTalentCardItem } from '@/types/home/landing';

export const DOT_MATRIX_COORDS: ReadonlyArray<readonly [number, number, number]> = [
  [12, 2, 1.3], [12, 6, 1.5], [12, 10, 1.8], [12, 14, 1.8], [12, 18, 1.5], [12, 22, 1.3],
  [2, 12, 1.3], [6, 12, 1.5], [10, 12, 1.8], [14, 12, 1.8], [18, 12, 1.5], [22, 12, 1.3],
  [6, 6, 1.2], [18, 6, 1.2], [6, 18, 1.2], [18, 18, 1.2],
] as const;

export const LANDING_NAV_LINKS: readonly LandingNavLink[] = [
  { href: '#energi', label: 'Tentang' },
  { href: '#talenta', label: 'Rekrutmen' },
  { href: '#arena', label: 'Workspace' },
  { href: '/kompetisi', label: 'Kompetisi' },
] as const;

export const LANDING_HERO_PILLARS: readonly LandingHeroPillar[] = [
  { kata: 'Match.', sub: 'Temukan rekan lintas jurusan' },
  { kata: 'Compete.', sorot: true, sub: 'Masuki arena kompetisi kampus' },
  { kata: 'Result.', sub: 'Eksekusi proyek hingga juara' },
] as const;

export const LANDING_MARQUEE_ITEMS: readonly string[] = [
  'TEAMUP CAMPUS',
  'SMART MATCHING',
  'TEAMUP CAMPUS',
  'COMPETITION HUB',
  'TEAMUP CAMPUS',
  'TEAM WORKSPACE',
] as const;

export const LANDING_SHOWCASE_FALLBACK: readonly LandingTalentCardItem[] = [
  {
    id: 'fallback-1',
    nama: 'Tim Padu Berdaya',
    peran: 'Hackathon Sistem Informasi',
    metrikUtama: '95%',
    labelUtama: 'skor kecocokan',
    metrikKedua: '4 slot',
    labelKedua: 'kuota tim',
    badgeAtas: 'x4',
    badgeBawah: 'FE/BE',
    to: '/rekrutmen',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'fallback-2',
    nama: 'AI & Product Squad',
    peran: 'Kompetisi Web & AI Nasional',
    metrikUtama: '90%',
    labelUtama: 'skor kecocokan',
    metrikKedua: '3 slot',
    labelKedua: 'terbuka',
    badgeAtas: 'x3',
    badgeBawah: 'UI/AI',
    to: '/talenta',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
  },
] as const;

export const LANDING_ARENA_SLIDES: readonly LandingArenaSlide[] = [
  {
    id: 'workspace',
    label: 'TEAMUP WORKSPACE',
    kataKunci: ['Elevate', 'Your', 'Campus', 'Team'],
    ctaLabel: 'BUKA WORKSPACE',
    to: '/login',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 'kompetisi',
    label: 'ARENA KOMPETISI',
    kataKunci: ['Build', 'Match', 'Compete', 'Win'],
    ctaLabel: 'JELAJAHI LOMBA',
    to: '/login',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80',
  },
] as const;

export const LANDING_HERO_IMAGE = 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=80';
