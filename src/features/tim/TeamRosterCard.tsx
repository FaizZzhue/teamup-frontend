import { Trophy, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ambilInisial } from '@/lib/formatters';
import type { AnggotaTim, Tim } from '@/types/dashboard/tim';

interface TeamRosterCardProps {
  tim: Tim;
  anggotaAktif: AnggotaTim[];
}

export function TeamRosterCard({ tim, anggotaAktif }: TeamRosterCardProps) {
  const ketua = typeof tim.ketua === 'object' ? tim.ketua : null;
  const kompetisi = typeof tim.kompetisi === 'object' ? tim.kompetisi : null;

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <CardTitle className="text-2xl">{tim.nama}</CardTitle>
            {kompetisi && (
              <p className="flex items-center gap-1.5 text-sm font-medium text-brand-ink">
                <Trophy className="h-4 w-4" />
                <Link to={`/kompetisi/${kompetisi._id}`} className="hover:underline">{kompetisi.nama}</Link>
              </p>
            )}
            {ketua && <p className="text-xs text-muted-foreground">Ketua Tim: {ketua.namaLengkap}</p>}
          </div>
          <Badge variant="secondary">{anggotaAktif.length} Anggota Aktif</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {tim.deskripsi && <p className="text-sm text-muted-foreground">{tim.deskripsi}</p>}
        <div>
          <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
            <Users className="h-4 w-4 text-brand-ink" />
            Roster Anggota
          </h2>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {anggotaAktif.map((a) => {
              const user = typeof a.pengguna === 'object' ? a.pengguna : null;
              return (
                <div key={a._id} className="flex items-center gap-2.5 rounded-lg border border-border p-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                    {ambilInisial(user?.namaLengkap)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{user?.namaLengkap ?? 'Anggota'}</p>
                    <p className="truncate text-xs text-muted-foreground">{a.peran}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
