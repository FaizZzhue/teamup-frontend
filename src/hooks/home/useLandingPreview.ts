import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { kompetisiService } from '@/services/kompetisi-service';
import { rekrutmenService } from '@/services/rekrutmen-service';
import type { LandingPreviewData } from '@/types/home/landing';

export function useLandingPreview() {
  return useAsyncQuery<LandingPreviewData>(
    async () => {
      const [compRes, recRes] = await Promise.all([
        kompetisiService.ambilSemua({ status: 'aktif', batas: 3 }),
        rekrutmenService.ambilSemua({ status: 'terbuka', batas: 3 }),
      ]);
      return { kompetisi: compRes.data, rekrutmen: recRes.data, totalKompetisi: compRes.total, totalRekrutmen: recRes.total };
    },
    { kompetisi: [], rekrutmen: [], totalKompetisi: 0, totalRekrutmen: 0 },
    'landing-preview',
  );
}
