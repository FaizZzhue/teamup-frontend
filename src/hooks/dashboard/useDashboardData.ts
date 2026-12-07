import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { kecocokanService } from '@/services/kecocokan-service';
import { kompetisiService } from '@/services/kompetisi-service';
import { notifikasiService } from '@/services/notifikasi-service';
import { rekrutmenService } from '@/services/rekrutmen-service';
import { timService } from '@/services/tim-service';
import type { Tim } from '@/types/dashboard/tim';
import type { DashboardData } from '@/types/dashboard/ui';

export function useDashboardData(idPengguna?: string) {
  return useAsyncQuery<DashboardData | null>(
    async () => {
      const [compRes, recRes, timRes, matchRes, notifRes] = await Promise.all([
        kompetisiService.ambilSemua({ status: 'aktif', batas: 6 }),
        rekrutmenService.ambilSemua({ status: 'terbuka', batas: 5 }),
        idPengguna ? timService.ambilTimSaya() : Promise.resolve({ sukses: true, pesan: '', data: [] as Tim[] }),
        idPengguna ? kecocokanService.ambilDaftar({ arah: 'masuk', status: 'menunggu' }) : Promise.resolve(null),
        idPengguna ? notifikasiService.ambilDaftar({ batas: 5 }) : Promise.resolve(null),
      ]);
      return {
        kompetisi: compRes.data,
        rekrutmen: recRes.data,
        tim: timRes.data,
        undanganMasuk: matchRes ? matchRes.data.totalMasuk : 0,
        undanganTerbaru: matchRes?.data.masuk[0] ?? null,
        notifikasiBelumDibaca: notifRes ? notifRes.jumlahBelumDibaca : 0,
        notifikasiTerbaru: notifRes?.data[0] ?? null,
      };
    },
    null,
    `dashboard:${idPengguna ?? 'tamu'}`,
  );
}
