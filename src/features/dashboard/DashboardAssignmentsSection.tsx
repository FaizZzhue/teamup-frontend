import { ArrowUpRight, Briefcase, Plus, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatTanggal } from '@/lib/formatters';
import type { Kompetisi } from '@/types/dashboard/kompetisi';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';

interface DashboardAssignmentsSectionProps {
  rekrutmen: Rekrutmen[];
  kompetisi: Kompetisi[];
}

export function DashboardAssignmentsSection({ rekrutmen, kompetisi }: DashboardAssignmentsSectionProps) {
  const rows = rekrutmen.slice(0, 2).map((r, i) => {
    const comp = typeof r.kompetisi === 'object' ? r.kompetisi : null;
    const totalKuota = r.peranDibutuhkan.reduce((s, p) => s + p.kuota, 0);
    const totalTerisi = r.peranDibutuhkan.reduce((s, p) => s + p.terisi, 0);
    const persen = totalKuota > 0 ? Math.round((totalTerisi / totalKuota) * 100) : 0;
    return {
      id: r._id,
      judul: r.judul,
      sub: comp ? `${comp.nama}` : r.komitmen,
      metaLabel: 'Komitmen',
      metaValue: r.komitmen,
      persen,
      rasio: `${totalTerisi}/${totalKuota}`,
      tanggal: comp ? formatTanggal(comp.batasPendaftaran) : '-',
      to: `/rekrutmen/${r._id}`,
      isAlt: i % 2 === 1,
    };
  });

  const fallbackKompetisi = kompetisi.slice(0, 2).map((k, i) => ({
    id: k._id,
    judul: k.nama,
    sub: k.penyelenggara,
    metaLabel: 'Kategori',
    metaValue: k.kategori,
    persen: 100,
    rasio: `${k.ukuranTim.minimal}-${k.ukuranTim.maksimal} org`,
    tanggal: formatTanggal(k.batasPendaftaran),
    to: `/kompetisi/${k._id}`,
    isAlt: i % 2 === 1,
  }));

  const daftar = rows.length > 0 ? rows : fallbackKompetisi;

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-base font-extrabold tracking-tight">Rekrutmen &amp; Kompetisi</h2>
        <Link to="/rekrutmen" className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground">
          Semua <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="space-y-3">
        {daftar.map((item) => (
          <Link key={item.id} to={item.to} className="grid grid-cols-12 items-center gap-3 rounded-xl border border-border/70 bg-background/50 px-3.5 py-3 transition-colors hover:border-primary/60">
            <div className="col-span-12 flex items-center gap-3 sm:col-span-5">
              <span className={item.isAlt ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-amber-800' : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground'}>
                {item.isAlt ? <Trophy className="h-4 w-4" /> : <Briefcase className="h-4 w-4" />}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-foreground">{item.judul}</p>
                <p className="truncate text-[11px] text-muted-foreground">{item.sub}</p>
              </div>
            </div>

            <div className="col-span-4 hidden sm:block sm:col-span-2">
              <p className="text-[10px] text-muted-foreground">{item.metaLabel}</p>
              <p className="truncate text-xs font-semibold">{item.metaValue}</p>
            </div>

            <div className="col-span-6 flex items-center gap-2 sm:col-span-3">
              <span className="text-[11px] font-bold tabular-nums">{item.persen}%</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-yellow-brand" style={{ width: `${item.persen}%` }} />
              </div>
            </div>

            <div className="col-span-6 text-right text-[11px] tabular-nums sm:col-span-2">
              <p className="font-bold text-foreground">{item.rasio}</p>
              <p className="text-[10px] text-muted-foreground">{item.tanggal}</p>
            </div>
          </Link>
        ))}

        <Link
          to="/rekrutmen?buat=1"
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-3 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Plus className="h-3.5 w-3.5" />
          </span>
          Tambah rekrutmen baru
        </Link>
      </div>
    </div>
  );
}
