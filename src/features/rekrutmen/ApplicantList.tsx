import { Check, ExternalLink, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BADGE_STATUS_KEPUTUSAN } from '@/constants/dashboard/status-badges';
import { formatTanggal } from '@/lib/formatters';
import type { Pelamar } from '@/types/dashboard/rekrutmen';

interface ApplicantListProps {
  pelamar: Pelamar[];
  adalahKetua: boolean;
  sedangProsesId: string | null;
  onProses: (idPelamar: string, status: 'diterima' | 'ditolak') => void;
}

export function ApplicantList({ pelamar, adalahKetua, sedangProsesId, onProses }: ApplicantListProps) {
  if (pelamar.length === 0) {
    return <p className="text-sm text-muted-foreground">Belum ada pelamar untuk rekrutmen ini.</p>;
  }

  return (
    <div className="space-y-3">
      {pelamar.map((item) => {
        const user = typeof item.pengguna === 'object' ? item.pengguna : null;
        const badgeVariant = BADGE_STATUS_KEPUTUSAN[item.status];

        return (
          <Card key={item._id}>
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{user?.namaLengkap ?? 'Mahasiswa'}</p>
                  <Badge variant="secondary">{item.peranDilamar}</Badge>
                  <Badge variant={badgeVariant}>{item.status}</Badge>
                </div>
                {user && (
                  <p className="text-xs text-muted-foreground">
                    {user.universitas} • {user.jurusan}
                  </p>
                )}
                <p className="text-sm text-foreground">{item.pesanMotivasi}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span>Melamar pada {formatTanggal(item.tanggalLamar)}</span>
                  {item.tautanPortofolio && (
                    <a
                      href={item.tautanPortofolio}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-brand-ink hover:underline"
                    >
                      Portofolio <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              {adalahKetua && item.status === 'menunggu' && (
                <div className="flex shrink-0 gap-2">
                  <Button
                    size="sm"
                    disabled={sedangProsesId === item._id}
                    onClick={() => onProses(item._id, 'diterima')}
                  >
                    <Check className="h-4 w-4" />
                    Terima
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={sedangProsesId === item._id}
                    onClick={() => onProses(item._id, 'ditolak')}
                  >
                    <X className="h-4 w-4" />
                    Tolak
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
