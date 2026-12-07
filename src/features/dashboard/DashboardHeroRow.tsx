import { Plus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BlurText } from '@/components/reactbits/BlurText';
import { CategoryArtwork } from '@/components/reactbits/CategoryArtwork';
import type { Pengguna } from '@/types/auth';
import type { Kompetisi } from '@/types/dashboard/kompetisi';

interface DashboardHeroRowProps {
  pengguna: Pengguna | null;
  kompetisi: Kompetisi[];
}

export function DashboardHeroRow({ pengguna, kompetisi }: DashboardHeroRowProps) {
  const namaDepan = pengguna ? pengguna.namaLengkap.split(' ')[0] : 'Teman';
  const kartu = kompetisi.slice(0, 4);

  return (
    <div className="grid items-stretch gap-4 xl:grid-cols-12">
      <div className="flex flex-col justify-center space-y-2.5 py-1 xl:col-span-4">
        <div className="flex items-center gap-2">
          <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-[28px]">
            <BlurText text={`Hi, ${namaDepan}!`} />
          </h1>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-yellow-brand/30 text-yellow-700 dark:text-yellow-brand">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
        </div>
        <p className="font-display text-xl font-extrabold leading-snug tracking-tight sm:text-2xl">
          Siap bangun tim &amp;{' '}
          <span className="text-yellow-brand">menang</span> hari ini?
        </p>
        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          {pengguna ? `${pengguna.universitas} · ${pengguna.jurusan}` : 'Temukan kompetisi kampus dan bangun tim terbaik Anda.'}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 xl:col-span-8">
        <Link
          to={pengguna ? '/rekrutmen?buat=1' : '/login'}
          className="col-span-2 flex min-h-[146px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-card/50 p-3 text-center transition-colors hover:border-primary hover:bg-card sm:col-span-1"
          title="Buat rekrutmen baru"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
            <Plus className="h-4 w-4" />
          </span>
          <span className="text-[11px] font-semibold text-muted-foreground">Rekrut</span>
        </Link>

        {kartu.map((item, idx) => (
          <Link
            key={item._id}
            to={`/kompetisi/${item._id}`}
            className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-3.5 text-center shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-md"
          >
            <div className="transition-transform duration-200 group-hover:scale-105">
              <CategoryArtwork variant={idx} />
            </div>
            <div className="mt-2 space-y-0.5">
              <p className="truncate font-display text-xs font-bold text-foreground">{item.kategori}</p>
              <p className="truncate text-[10px] text-muted-foreground">{item.nama}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
