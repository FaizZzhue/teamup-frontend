import { Calendar, Clock } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { getErrorMessage } from '@/lib/api-client';
import { formatTanggal, formatWaktuSingkat } from '@/lib/formatters';
import { kecocokanService } from '@/services/kecocokan-service';
import type { Kecocokan } from '@/types/dashboard/kecocokan';
import type { Notifikasi } from '@/types/dashboard/komunikasi';

interface DashboardRightPanelsProps {
  notifikasi: Notifikasi | null;
  undangan: Kecocokan | null;
  onReload: () => void;
}

export function DashboardRightPanels({ notifikasi, undangan, onReload }: DashboardRightPanelsProps) {
  const [busy, setBusy] = useState(false);

  async function responUndangan(status: 'diterima' | 'ditolak') {
    if (!undangan) return;
    setBusy(true);
    try {
      const res = await kecocokanService.respon(undangan._id, { status });
      toast.success(res.pesan);
      onReload();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  const pengirim = undangan && typeof undangan.pengirim === 'object' ? undangan.pengirim : null;
  const tim = undangan && typeof undangan.tim === 'object' ? undangan.tim : null;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-sm font-extrabold">Notifikasi</h2>
          <Link to="/notifikasi" className="text-[11px] font-semibold text-muted-foreground hover:text-foreground">
            Semua
          </Link>
        </div>

        <Link to="/notifikasi" className="block rounded-xl bg-background/80 p-3.5 transition-colors hover:bg-muted">
          {notifikasi ? (
            <>
              <p className="truncate text-xs font-bold text-foreground">{notifikasi.judul}</p>
              <p className="mt-1 line-clamp-2 text-[11px] text-muted-foreground">{notifikasi.pesan}</p>
              <div className="mt-2.5 flex items-center gap-3 text-[10px] text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{formatTanggal(notifikasi.createdAt)}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{formatWaktuSingkat(notifikasi.createdAt)}</span>
              </div>
            </>
          ) : (
            <p className="text-xs text-muted-foreground">Belum ada notifikasi baru.</p>
          )}
        </Link>
      </div>

      <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-extrabold">Undangan Tim</h2>
          <Link to="/kecocokan" className="text-[11px] font-semibold text-muted-foreground hover:text-foreground">Detail</Link>
        </div>

        {undangan ? (
          <div className="mt-2.5 space-y-3">
            <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              {formatTanggal(undangan.createdAt)} · {undangan.skorKecocokan}% cocok
            </p>
            <p className="text-xs text-foreground">
              Undangan dari <strong>{pengirim?.namaLengkap ?? 'Ketua Tim'}</strong>
              {tim ? ` ke ${tim.nama}` : ''}.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <Button size="sm" variant="outline" className="flex-1" disabled={busy} onClick={() => void responUndangan('ditolak')}>
                Tolak
              </Button>
              <Button size="sm" className="flex-1" disabled={busy} onClick={() => void responUndangan('diterima')}>
                Terima
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-2.5 space-y-3">
            <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Belum ada undangan menunggu
            </p>
            <div className="flex items-center gap-2">
              <Button asChild size="sm" variant="outline" className="flex-1"><Link to="/kecocokan">Riwayat</Link></Button>
              <Button asChild size="sm" className="flex-1"><Link to="/talenta">Cari Tim</Link></Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
