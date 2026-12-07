import { useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { pesanService } from '@/services/pesan-service';
import { talentaService } from '@/services/talenta-service';
import { timService } from '@/services/tim-service';
import type { RiwayatPercakapan, TargetObrolan } from '@/types/dashboard/komunikasi';

async function ambilHalamanTerbaru(target: string, tipe?: 'pribadi' | 'tim'): Promise<RiwayatPercakapan> {
  const first = await pesanService.ambilPercakapan(target, tipe ? { tipe, batas: 50 } : { batas: 50 });
  if (first.totalHalaman > 1) {
    const last = await pesanService.ambilPercakapan(target, { ...(tipe ? { tipe } : {}), halaman: first.totalHalaman, batas: 50 });
    return last.data;
  }
  return first.data;
}

export function usePesanPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const targetParam = searchParams.get('target');
  const tipeParam = searchParams.get('tipe') as 'pribadi' | 'tim' | null;

  const listQuery = useAsyncQuery<{ targetTim: TargetObrolan[]; targetUser: TargetObrolan[] }>(
    async () => {
      const [timRes, talentaRes] = await Promise.all([timService.ambilTimSaya(), talentaService.temukan({ batas: 50 })]);
      return {
        targetTim: timRes.data.map((t) => ({ id: t._id, label: t.nama, sublabel: 'Grup Tim', tipe: 'tim' })),
        targetUser: talentaRes.data.map((u) => ({ id: u._id, label: u.namaLengkap, sublabel: u.universitas, tipe: 'pribadi' })),
      };
    },
    { targetTim: [], targetUser: [] },
    'pesan-kontak',
  );

  const chatQuery = useAsyncQuery<RiwayatPercakapan | null>(
    async () => ambilHalamanTerbaru(targetParam!, tipeParam ?? undefined),
    null,
    `pesan-chat:${targetParam ?? ''}:${tipeParam ?? ''}`,
    Boolean(targetParam),
  );

  const { setData: setChatData } = chatQuery;
  const percakapanAktif = targetParam ? chatQuery.data : null;

  const segarkanPelan = useCallback(async () => {
    if (!targetParam || document.visibilityState !== 'visible') return;
    try {
      const latest = await ambilHalamanTerbaru(targetParam, tipeParam ?? undefined);
      setChatData(latest);
    } catch {
      // Abaikan galat polling latar belakang agar UI tidak terganggu
    }
  }, [targetParam, tipeParam, setChatData]);

  useEffect(() => {
    if (!targetParam) return undefined;
    const id = window.setInterval(() => void segarkanPelan(), 8000);
    return () => window.clearInterval(id);
  }, [targetParam, segarkanPelan]);

  function pilihTarget(item: TargetObrolan) {
    setSearchParams({ target: item.id, tipe: item.tipe });
  }

  async function handleKirim(isi: string) {
    if (!targetParam || !percakapanAktif) return;
    const payload = percakapanAktif.jenisObrolan === 'tim' ? { idTim: targetParam, isi } : { idPenerima: targetParam, isi };
    await pesanService.kirim(payload);
    const latest = await ambilHalamanTerbaru(targetParam, percakapanAktif.jenisObrolan);
    setChatData(latest);
  }

  return { targetParam, listQuery, chatQuery, percakapanAktif, pilihTarget, handleKirim };
}
