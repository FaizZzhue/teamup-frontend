import { Send, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';

interface RecruitmentDetailCardProps {
  rekrutmen: Rekrutmen;
  bisaMelamar: boolean;
  sudahMelamar: boolean;
  onBukaLamar: () => void;
}

export function RecruitmentDetailCard({ rekrutmen, bisaMelamar, sudahMelamar, onBukaLamar }: RecruitmentDetailCardProps) {
  const ketua = typeof rekrutmen.ketua === 'object' ? rekrutmen.ketua : null;
  const kompetisi = typeof rekrutmen.kompetisi === 'object' ? rekrutmen.kompetisi : null;
  const tim = typeof rekrutmen.tim === 'object' ? rekrutmen.tim : null;

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <Badge variant={rekrutmen.status === 'terbuka' ? 'success' : 'muted'}>{rekrutmen.status}</Badge>
              <Badge variant="accent">{rekrutmen.komitmen}</Badge>
              {kompetisi && <Badge variant="outline">{kompetisi.kategori}</Badge>}
            </div>
            <CardTitle className="text-2xl">{rekrutmen.judul}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Ketua: <strong className="text-foreground">{ketua?.namaLengkap ?? 'Mahasiswa'}</strong>
              {tim && (
                <>
                  {' '}• Tim: <Link to={`/tim/${tim._id}`} className="font-medium text-brand-ink hover:underline">{tim.nama}</Link>
                </>
              )}
            </p>
            {kompetisi && (
              <p className="text-sm">
                Kompetisi: <Link to={`/kompetisi/${kompetisi._id}`} className="font-medium text-brand-ink hover:underline">{kompetisi.nama}</Link>
              </p>
            )}
          </div>

          {bisaMelamar && (
            <Button disabled={sudahMelamar} onClick={onBukaLamar}>
              <Send className="h-4 w-4" />
              {sudahMelamar ? 'Sudah Melamar' : 'Lamar Peran'}
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div>
          <h2 className="mb-1.5 text-sm font-semibold">Deskripsi Proyek</h2>
          <p className="whitespace-pre-line text-sm text-muted-foreground">{rekrutmen.deskripsi}</p>
        </div>

        <div className="space-y-2">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold">
            <Users className="h-4 w-4 text-brand-ink" />
            Kebutuhan Peran &amp; Kuota
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {rekrutmen.peranDibutuhkan.map((peran) => (
              <div key={peran._id || peran.namaPeran} className="rounded-lg border border-border p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium">{peran.namaPeran}</p>
                  <Badge variant={peran.terisi >= peran.kuota ? 'muted' : 'secondary'}>{peran.terisi}/{peran.kuota} terisi</Badge>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {peran.keahlianDibutuhkan.map((skill) => <Badge key={skill} variant="outline">{skill}</Badge>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
