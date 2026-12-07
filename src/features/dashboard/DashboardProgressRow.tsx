import { Link } from 'react-router-dom';
import { ScoreRing } from '@/components/reactbits/ScoreRing';
import type { Pengguna } from '@/types/auth';
import type { DashboardData } from '@/types/dashboard/ui';

interface DashboardProgressRowProps {
  pengguna: Pengguna | null;
  data: DashboardData;
}

export function DashboardProgressRow({ pengguna, data }: DashboardProgressRowProps) {
  const semuaTugas = data.tim.flatMap((t) => t.tugas);
  const selesai = semuaTugas.filter((t) => t.status === 'selesai').length;
  const persenTugas = semuaTugas.length > 0 ? Math.round((selesai / semuaTugas.length) * 100) : 0;

  const totalKuota = data.rekrutmen.reduce((s, r) => s + r.peranDibutuhkan.reduce((a, p) => a + p.kuota, 0), 0);
  const totalTerisi = data.rekrutmen.reduce((s, r) => s + r.peranDibutuhkan.reduce((a, p) => a + p.terisi, 0), 0);
  const persenKuota = totalKuota > 0 ? Math.round((totalTerisi / totalKuota) * 100) : 0;

  const items = [
    {
      label: 'KELENGKAPAN',
      judul: 'Profil',
      value: pengguna ? (pengguna.kekuatanProfil ?? 0) : 0,
      meta: pengguna ? `${pengguna.keahlian.length} keahlian` : 'Masuk akun',
      ringColor: '#d4f56b',
      to: pengguna ? '/profil' : '/login',
    },
    {
      label: 'PROGRES TIM',
      judul: 'Tugas Tim',
      value: persenTugas,
      meta: `${selesai}/${semuaTugas.length} selesai`,
      ringColor: '#f4cb46',
      to: '/tim',
    },
    {
      label: 'REKRUTMEN',
      judul: 'Kuota Tim',
      value: persenKuota,
      meta: `${totalTerisi}/${totalKuota} terisi`,
      ringColor: '#c4b5fd',
      to: '/rekrutmen',
    },
  ];

  return (
    <div className="grid gap-3.5 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.judul} className="flex flex-col justify-between gap-3 rounded-2xl border border-border/80 bg-card p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <ScoreRing value={item.value} size={46} strokeColor={item.ringColor} />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{item.label}</p>
              <p className="truncate font-display text-sm font-bold text-foreground">{item.judul}</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[11px] text-muted-foreground">{item.meta}</span>
            <Link to={item.to} className="rounded-lg bg-primary px-3 py-1 text-[11px] font-bold text-primary-foreground transition-opacity hover:opacity-90">
              Cek
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
