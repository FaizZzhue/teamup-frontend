import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScoreRing } from '@/components/reactbits/ScoreRing';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Pengguna } from '@/types/auth';
import type { Tim } from '@/types/tim';

interface DashboardTeamSummaryProps {
  pengguna: Pengguna | null;
  tim: Tim[];
}

export function DashboardTeamSummary({ pengguna, tim }: DashboardTeamSummaryProps) {
  return (
    <Card className="flex flex-col justify-between lg:col-span-5">
      <CardHeader className="flex-row items-center justify-between pb-3">
        <CardTitle className="text-sm font-bold">{pengguna ? 'Tim & Profil' : 'Mulai Kolaborasi'}</CardTitle>
        {pengguna && (
          <Link to="/tim" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
            Semua <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        {pengguna ? (
          <>
            <Link to="/profil" className="flex items-center justify-between rounded-xl border border-border bg-muted/40 p-3 transition-colors hover:border-primary/40">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-foreground">{pengguna.namaLengkap}</p>
                <p className="truncate text-[11px] text-muted-foreground">{pengguna.universitas} · {pengguna.jurusan}</p>
              </div>
              <ScoreRing value={pengguna.kekuatanProfil ?? 0} size={42} />
            </Link>

            {tim.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-4 text-center">
                <p className="text-xs text-muted-foreground">Belum tergabung di tim.</p>
                <Button asChild size="sm" variant="outline" className="mt-2.5">
                  <Link to="/rekrutmen">Jelajahi Rekrutmen</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {tim.slice(0, 3).map((item) => {
                  const selesai = item.tugas.filter((t) => t.status === 'selesai').length;
                  const pct = item.tugas.length > 0 ? Math.round((selesai / item.tugas.length) * 100) : 0;
                  return (
                    <Link key={item._id} to={`/tim/${item._id}`} className="block space-y-1.5 rounded-xl border border-border p-3 transition-colors hover:border-primary/40">
                      <div className="flex items-center justify-between text-xs">
                        <span className="truncate font-semibold">{item.nama}</span>
                        <span className="tabular-nums text-muted-foreground">{selesai}/{item.tugas.length}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full flex-col items-start justify-center gap-3 py-4">
            <p className="text-sm font-semibold">Masuk untuk mengelola tim, undangan, dan obrolan grup.</p>
            <div className="flex gap-2">
              <Button asChild size="sm"><Link to="/login">Masuk</Link></Button>
              <Button asChild size="sm" variant="outline"><Link to="/register">Daftar</Link></Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
