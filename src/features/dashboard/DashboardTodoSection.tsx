import { ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ambilInisial } from '@/lib/formatters';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';
import type { Tim } from '@/types/dashboard/tim';

interface DashboardTodoSectionProps {
  tim: Tim[];
  rekrutmen: Rekrutmen[];
}

export function DashboardTodoSection({ tim, rekrutmen }: DashboardTodoSectionProps) {
  const semuaTugas = tim.flatMap((t) =>
    t.tugas.map((task) => ({
      id: task._id,
      judul: task.judul,
      tag: t.nama,
      status: task.status,
      orang: typeof task.ditugaskanKe === 'object' && task.ditugaskanKe ? task.ditugaskanKe.namaLengkap : 'Tim',
      to: `/tim/${t._id}`,
    })),
  );
  const tugasPrioritas = [...semuaTugas.filter((t) => t.status !== 'selesai'), ...semuaTugas.filter((t) => t.status === 'selesai')];

  const fallbackRekrutmen = rekrutmen.slice(0, 2).map((r) => ({
    id: r._id,
    judul: r.judul,
    tag: r.kompetisi && typeof r.kompetisi === 'object' ? r.kompetisi.kategori : 'Rekrutmen',
    status: r.komitmen,
    orang: r.ketua && typeof r.ketua === 'object' ? r.ketua.namaLengkap : 'Ketua Tim',
    to: `/rekrutmen/${r._id}`,
  }));

  const cards = (tugasPrioritas.length > 0 ? tugasPrioritas : fallbackRekrutmen).slice(0, 2);
  const punyaTugas = tugasPrioritas.length > 0;
  const anggota = tim.flatMap((t) => t.anggota.filter((a) => a.status === 'aktif')).slice(0, 3);

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-base font-extrabold tracking-tight">
            {punyaTugas ? 'Daftar Tugas' : 'Lowongan Pilihan'}
          </h2>
          <span className="h-2 w-2 rounded-full bg-primary" />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {anggota.map((a) => {
              const user = typeof a.pengguna === 'object' ? a.pengguna : null;
              return (
                <span key={a._id} title={user?.namaLengkap ?? a.peran} className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-[9px] font-bold text-foreground ring-2 ring-card">
                  {ambilInisial(user?.namaLengkap)}
                </span>
              );
            })}
            <Link to="/rekrutmen?buat=1" className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-card" title="Tambah">
              <Plus className="h-3 w-3" />
            </Link>
          </div>
          <Link to={punyaTugas ? '/tim' : '/rekrutmen'} className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground">
            Semua <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {cards.length === 0 ? (
        <p className="py-8 text-center text-xs text-muted-foreground">Belum ada tugas aktif.</p>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2">
          {cards.map((item, idx) => {
            const isDarkCard = idx === 0;
            return (
              <Link
                key={item.id}
                to={item.to}
                className={
                  isDarkCard
                    ? 'flex min-h-[126px] flex-col justify-between rounded-2xl bg-obsidian p-4 text-obsidian-foreground transition-transform hover:-translate-y-0.5'
                    : 'flex min-h-[126px] flex-col justify-between rounded-2xl border border-border bg-background/70 p-4 text-foreground transition-transform hover:-translate-y-0.5'
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="line-clamp-2 font-display text-sm font-bold leading-snug">{item.judul}</p>
                  <span
                    className={
                      isDarkCard
                        ? 'shrink-0 rounded-lg bg-white px-2.5 py-0.5 text-[10px] font-bold text-zinc-900 dark:bg-zinc-900 dark:text-white'
                        : 'shrink-0 rounded-lg bg-orange-100 px-2.5 py-0.5 text-[10px] font-bold text-orange-800 dark:bg-orange-500/20 dark:text-orange-300'
                    }
                  >
                    {item.status}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span
                    className={
                      isDarkCard
                        ? 'max-w-[140px] truncate rounded-lg bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-900 dark:bg-amber-200 dark:text-amber-950'
                        : 'max-w-[140px] truncate rounded-lg bg-sky-100 px-2.5 py-1 text-[10px] font-bold text-sky-800 dark:bg-sky-500/20 dark:text-sky-300'
                    }
                  >
                    {item.tag}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className={isDarkCard ? 'max-w-[90px] truncate opacity-75' : 'max-w-[90px] truncate text-muted-foreground'}>{item.orang}</span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                      {ambilInisial(item.orang)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
