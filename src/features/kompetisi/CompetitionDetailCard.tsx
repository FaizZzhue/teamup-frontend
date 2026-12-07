import { Bookmark, Calendar, Pencil, Trash2, Trophy, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatTanggal, hitungSisaHari } from '@/lib/formatters';
import type { Kompetisi } from '@/types/dashboard/kompetisi';

interface CompetitionDetailCardProps {
  kompetisi: Kompetisi;
  bisaSimpan: boolean;
  adalahAdmin: boolean;
  onToggleSimpan: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function CompetitionDetailCard({ kompetisi, bisaSimpan, adalahAdmin, onToggleSimpan, onEdit, onDelete }: CompetitionDetailCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{kompetisi.kategori}</Badge>
              <Badge variant={kompetisi.status === 'aktif' ? 'success' : 'muted'}>{kompetisi.status}</Badge>
            </div>
            <CardTitle className="text-2xl">{kompetisi.nama}</CardTitle>
            <p className="text-sm text-muted-foreground">Diselenggarakan oleh {kompetisi.penyelenggara}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {bisaSimpan && (
              <Button variant="outline" size="sm" onClick={onToggleSimpan}>
                <Bookmark className={kompetisi.sudahDisimpan ? 'h-4 w-4 fill-brand-ink text-brand-ink' : 'h-4 w-4'} />
                {kompetisi.sudahDisimpan ? 'Tersimpan' : 'Simpan'} ({kompetisi.jumlahSimpan ?? 0})
              </Button>
            )}
            {adalahAdmin && (
              <>
                <Button variant="outline" size="sm" onClick={onEdit}><Pencil className="h-4 w-4" />Ubah</Button>
                <Button variant="destructive" size="sm" onClick={onDelete}><Trash2 className="h-4 w-4" />Hapus</Button>
              </>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid gap-3 rounded-lg bg-muted/50 p-4 text-sm sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-brand-ink" />
            <div>
              <p className="text-xs text-muted-foreground">Total Hadiah</p>
              <p className="font-semibold">{kompetisi.totalHadiah || '-'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-brand-ink" />
            <div>
              <p className="text-xs text-muted-foreground">Batas Pendaftaran</p>
              <p className="font-semibold">{formatTanggal(kompetisi.batasPendaftaran)} ({hitungSisaHari(kompetisi.batasPendaftaran)})</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-brand-ink" />
            <div>
              <p className="text-xs text-muted-foreground">Ukuran Tim</p>
              <p className="font-semibold">{kompetisi.ukuranTim.minimal}–{kompetisi.ukuranTim.maksimal} mahasiswa</p>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-sm font-semibold">Deskripsi Kompetisi</h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{kompetisi.deskripsi}</p>
        </div>
      </CardContent>
    </Card>
  );
}
