import { Bell, Briefcase, CheckCircle2, HeartHandshake, Layers, Trophy, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CountUp } from '@/components/reactbits/CountUp';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import type { Pengguna } from '@/types/auth';
import type { DashboardData } from '@/types/ui';

interface DashboardKpiRowProps {
  pengguna: Pengguna | null;
  data: DashboardData;
}

export function DashboardKpiRow({ pengguna, data }: DashboardKpiRowProps) {
  const semuaTugas = data.tim.flatMap((t) => t.tugas);
  const tugasSelesai = semuaTugas.filter((t) => t.status === 'selesai').length;
  const persenTugas = semuaTugas.length > 0 ? Math.round((tugasSelesai / semuaTugas.length) * 100) : 0;
  const totalSlot = data.rekrutmen.reduce((sum, r) => sum + r.peranDibutuhkan.reduce((s, p) => s + Math.max(0, p.kuota - p.terisi), 0), 0);
  const kategoriUnik = new Set(data.kompetisi.map((k) => k.kategori)).size;

  const cards = pengguna
    ? [
        { to: '/tim', label: 'Tim Aktif', value: data.tim.length, suffix: '', meta: `${semuaTugas.length} total tugas`, icon: Users },
        { to: '/tim', label: 'Tugas Selesai', value: persenTugas, suffix: '%', meta: `${tugasSelesai}/${semuaTugas.length} selesai`, icon: CheckCircle2 },
        { to: '/kecocokan', label: 'Undangan Masuk', value: data.undanganMasuk, suffix: '', meta: 'Menunggu respon', icon: HeartHandshake },
        { to: '/notifikasi', label: 'Notifikasi Baru', value: data.notifikasiBelumDibaca, suffix: '', meta: 'Belum dibaca', icon: Bell },
      ]
    : [
        { to: '/kompetisi', label: 'Kompetisi Aktif', value: data.kompetisi.length, suffix: '', meta: 'Sedang dibuka', icon: Trophy },
        { to: '/rekrutmen', label: 'Rekrutmen Terbuka', value: data.rekrutmen.length, suffix: '', meta: 'Tim mencari rekan', icon: Briefcase },
        { to: '/rekrutmen', label: 'Slot Peran Tersedia', value: totalSlot, suffix: '', meta: 'Kuota masih kosong', icon: Users },
        { to: '/kompetisi', label: 'Kategori Lomba', value: kategoriUnik, suffix: '', meta: 'Bidang kompetisi', icon: Layers },
      ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ to, label, value, suffix, meta, icon: Icon }) => (
        <Link key={label} to={to} className="block">
          <SpotlightCard className="h-full p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">{label}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-primary">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-display text-3xl font-extrabold tracking-tight">
              <CountUp to={value} suffix={suffix} />
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{meta}</p>
          </SpotlightCard>
        </Link>
      ))}
    </div>
  );
}
