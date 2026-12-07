import { CheckCheck } from 'lucide-react';
import { EmptyState, ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNotifikasiPage } from '@/hooks/dashboard/useNotifikasiPage';
import { formatWaktuSingkat } from '@/lib/formatters';

export function NotifikasiPage() {
  const { data, loading, error, reload, handleBacaSatu, handleBacaSemua } = useNotifikasiPage();

  if (loading) return <LoadingState label="Memuat notifikasi..." />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h1 className="font-display text-2xl font-extrabold tracking-tight">Notifikasi</h1>
          {data.belumDibaca > 0 && <Badge variant="default" className="tabular-nums">{data.belumDibaca} baru</Badge>}
        </div>
        {data.belumDibaca > 0 && (
          <Button variant="outline" size="sm" onClick={() => void handleBacaSemua()}>
            <CheckCheck className="h-4 w-4" />
            Tandai Semua Dibaca
          </Button>
        )}
      </div>

      {data.daftar.length === 0 ? (
        <EmptyState title="Belum ada notifikasi" description="Pembaruan undangan tim, lamaran, dan tenggat kompetisi akan tampil di sini." />
      ) : (
        <div className="space-y-2.5">
          {data.daftar.map((item) => (
            <Card key={item._id} className={item.sudahDibaca ? 'opacity-75' : 'border-primary/40 bg-secondary/25'}>
              <CardContent className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{item.judul}</p>
                    <Badge variant="outline">{item.tipe}</Badge>
                    {!item.sudahDibaca && <Badge variant="default">Baru</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">{item.pesan}</p>
                  <p className="text-xs text-muted-foreground">{formatWaktuSingkat(item.createdAt)}</p>
                </div>
                {!item.sudahDibaca && (
                  <Button variant="outline" size="sm" onClick={() => void handleBacaSatu(item._id)}>
                    Tandai Dibaca
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
