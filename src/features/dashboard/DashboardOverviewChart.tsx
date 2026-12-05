import { motion } from 'framer-motion';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Kompetisi } from '@/types/kompetisi';
import type { Tim } from '@/types/tim';

interface DashboardOverviewChartProps {
  tim: Tim[];
  kompetisi: Kompetisi[];
  sudahMasuk: boolean;
}

export function DashboardOverviewChart({ tim, kompetisi, sudahMasuk }: DashboardOverviewChartProps) {
  const [tab, setTab] = useState<'tugas' | 'kategori'>(sudahMasuk ? 'tugas' : 'kategori');

  const semuaTugas = tim.flatMap((t) => t.tugas);
  const dataTugas = [
    { label: 'Belum Dikerjakan', count: semuaTugas.filter((t) => t.status === 'belum').length, color: 'bg-zinc-400 dark:bg-zinc-500' },
    { label: 'Sedang Dikerjakan', count: semuaTugas.filter((t) => t.status === 'dikerjakan').length, color: 'bg-amber-500' },
    { label: 'Selesai', count: semuaTugas.filter((t) => t.status === 'selesai').length, color: 'bg-emerald-500' },
  ];

  const kategoriMap = new Map<string, number>();
  kompetisi.forEach((k) => kategoriMap.set(k.kategori, (kategoriMap.get(k.kategori) ?? 0) + 1));
  const dataKategori = Array.from(kategoriMap.entries()).map(([label, count]) => ({ label, count, color: 'bg-primary' }));

  const rows = tab === 'tugas' ? dataTugas : dataKategori;
  const maxCount = Math.max(1, ...rows.map((r) => r.count));
  const total = rows.reduce((sum, r) => sum + r.count, 0);

  return (
    <Card className="lg:col-span-7">
      <CardHeader className="flex-row items-center justify-between gap-2 pb-4">
        <CardTitle className="text-sm font-bold">Ringkasan Aktivitas</CardTitle>
        <div className="inline-flex rounded-lg border border-border bg-muted/60 p-0.5 text-xs">
          {sudahMasuk && (
            <button
              type="button"
              onClick={() => setTab('tugas')}
              className={cn('rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer', tab === 'tugas' ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground')}
            >
              Tugas Tim
            </button>
          )}
          <button
            type="button"
            onClick={() => setTab('kategori')}
            className={cn('rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer', tab === 'kategori' ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground')}
          >
            Kategori Lomba
          </button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {total === 0 ? (
          <p className="py-10 text-center text-xs text-muted-foreground">Belum ada data untuk ditampilkan.</p>
        ) : (
          rows.map((row) => {
            const widthPct = Math.round((row.count / maxCount) * 100);
            const sharePct = Math.round((row.count / total) * 100);
            return (
              <div key={row.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground">{row.label}</span>
                  <span className="tabular-nums text-muted-foreground">
                    <strong className="text-foreground">{row.count}</strong> ({sharePct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${widthPct}%` }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className={cn('h-full rounded-full', row.color)}
                  />
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
