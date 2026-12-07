import { Check, X } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { BADGE_STATUS_KEPUTUSAN } from '@/constants/dashboard/status-badges';
import { formatTanggal } from '@/lib/formatters';
import type { Kecocokan } from '@/types/dashboard/kecocokan';

interface MatchInviteCardProps {
  item: Kecocokan;
  arah: 'masuk' | 'keluar';
  sedangProses?: boolean;
  onRespon?: (id: string, status: 'diterima' | 'ditolak', peran?: string) => void;
}

export function MatchInviteCard({ item, arah, sedangProses, onRespon }: MatchInviteCardProps) {
  const [peran, setPeran] = useState('');
  const pengirim = typeof item.pengirim === 'object' ? item.pengirim : null;
  const penerima = typeof item.penerima === 'object' ? item.penerima : null;
  const tim = typeof item.tim === 'object' ? item.tim : null;
  const rekrutmen = typeof item.rekrutmen === 'object' ? item.rekrutmen : null;

  const badgeVariant = BADGE_STATUS_KEPUTUSAN[item.status];

  return (
    <Card>
      <CardContent className="space-y-3 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-semibold">
              {arah === 'masuk' ? `Dari: ${pengirim?.namaLengkap ?? 'Ketua Tim'}` : `Kepada: ${penerima?.namaLengkap ?? 'Kandidat'}`}
            </p>
            <p className="text-xs text-muted-foreground">
              {tim ? `Tim: ${tim.nama}` : ''}
              {tim && rekrutmen ? ' • ' : ''}
              {rekrutmen ? `Rekrutmen: ${rekrutmen.judul}` : ''}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <Badge variant="default">{item.skorKecocokan}% Cocok</Badge>
            <Badge variant={badgeVariant}>{item.status}</Badge>
          </div>
        </div>

        {item.pesan && <p className="rounded-lg bg-muted/60 p-3 text-sm">{item.pesan}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs text-muted-foreground">Dikirim {formatTanggal(item.createdAt)}</span>

          {arah === 'masuk' && item.status === 'menunggu' && onRespon && (
            <div className="flex flex-wrap items-center gap-2">
              <Input
                className="h-8 w-44 text-xs"
                placeholder="Peran (opsional)"
                value={peran}
                onChange={(e) => setPeran(e.target.value)}
              />
              <Button size="sm" disabled={sedangProses} onClick={() => onRespon(item._id, 'diterima', peran.trim() || undefined)}>
                <Check className="h-4 w-4" />
                Terima
              </Button>
              <Button size="sm" variant="outline" disabled={sedangProses} onClick={() => onRespon(item._id, 'ditolak')}>
                <X className="h-4 w-4" />
                Tolak
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
