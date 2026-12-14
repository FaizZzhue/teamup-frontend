import { useMemo, useRef } from 'react';
import { LANDING_SHOWCASE_FALLBACK } from '@/constants/home/landing';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';
import type { LandingTalentCardItem } from '@/types/home/landing';

export function useTalentShowcase(rekrutmen: Rekrutmen[]) {
  const trackRef = useRef<HTMLDivElement>(null);

  const cards = useMemo<LandingTalentCardItem[]>(() => {
    const liveCards: LandingTalentCardItem[] = rekrutmen.slice(0, 4).map((r, idx) => {
      const ketua = typeof r.ketua === 'object' ? r.ketua : null;
      const totalKuota = r.peranDibutuhkan.reduce((s, p) => s + p.kuota, 0);
      const totalTerisi = r.peranDibutuhkan.reduce((s, p) => s + p.terisi, 0);
      const persen = totalKuota > 0 ? Math.round((totalTerisi / totalKuota) * 100) : 100;
      return {
        id: r._id,
        nama: ketua?.namaLengkap ?? r.judul,
        peran: r.judul,
        metrikUtama: `${persen}%`,
        labelUtama: 'kuota terisi',
        metrikKedua: `${totalKuota} slot`,
        labelKedua: r.komitmen,
        badgeAtas: `x${r.peranDibutuhkan.length}`,
        badgeBawah: `${totalTerisi}/${totalKuota}`,
        to: `/rekrutmen/${r._id}`,
        image: LANDING_SHOWCASE_FALLBACK[idx % LANDING_SHOWCASE_FALLBACK.length].image,
      };
    });

    return liveCards.length >= 2 ? liveCards : [...liveCards, ...LANDING_SHOWCASE_FALLBACK.slice(liveCards.length)];
  }, [rekrutmen]);

  function scrollPrev() {
    trackRef.current?.scrollBy({ left: -520, behavior: 'smooth' });
  }

  function scrollNext() {
    trackRef.current?.scrollBy({ left: 520, behavior: 'smooth' });
  }

  return { trackRef, cards, scrollPrev, scrollNext };
}
