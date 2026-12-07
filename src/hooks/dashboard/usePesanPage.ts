import { useSearchParams } from 'react-router-dom';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { pesanService } from '@/services/pesan-service';
import { talentaService } from '@/services/talenta-service';
import { timService } from '@/services/tim-service';
import type { RiwayatPercakapan, TargetObrolan } from '@/types/dashboard/komunikasi';

export function usePesanPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const targetParam = searchParams.get('target');
  const tipeParam = searchParams.get('tipe') as 'pribadi' | 'tim' | null;

  const listQuery = useAsyncQuery<{ targetTim: TargetObrolan[]; targetUser: TargetObrolan[] }>(
    async () => {
      const [timRes, talentaRes] = await Promise.all([timService.ambilTimSaya(), talentaService.temukan({ batas: 25 })]);
      return {
        targetTim: timRes.data.map((t) => ({ id: t._id, label: t.nama, sublabel: 'Grup Tim', tipe: 'tim' })),
        targetUser: talentaRes.data.map((u) => ({ id: u._id, label: u.namaLengkap, sublabel: u.universitas, tipe: 'pribadi' })),
      };
    },
    { targetTim: [], targetUser: [] },
    'pesan-kontak',
  );

  const chatQuery = useAsyncQuery<RiwayatPercakapan | null>(
    async () => (await pesanService.ambilPercakapan(targetParam!, tipeParam ? { tipe: tipeParam } : undefined)).data,
    null,
    `pesan-chat:${targetParam ?? ''}:${tipeParam ?? ''}`,
    Boolean(targetParam),
  );

  const percakapanAktif = targetParam ? chatQuery.data : null;

  function pilihTarget(item: TargetObrolan) {
    setSearchParams({ target: item.id, tipe: item.tipe });
  }

  async function handleKirim(isi: string) {
    if (!targetParam || !percakapanAktif) return;
    const payload = percakapanAktif.jenisObrolan === 'tim' ? { idTim: targetParam, isi } : { idPenerima: targetParam, isi };
    await pesanService.kirim(payload);
    const res = await pesanService.ambilPercakapan(targetParam, { tipe: percakapanAktif.jenisObrolan });
    chatQuery.setData(res.data);
  }

  return { targetParam, listQuery, chatQuery, percakapanAktif, pilihTarget, handleKirim };
}
