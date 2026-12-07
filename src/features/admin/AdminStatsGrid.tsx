import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { StatistikAdmin } from '@/types/dashboard/komunikasi';

export function AdminStatsGrid({ statistik }: { statistik: StatistikAdmin }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Total Pengguna</CardDescription>
          <CardTitle className="text-2xl">{statistik.pengguna.total}</CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          {statistik.pengguna.mahasiswa} mahasiswa • {statistik.pengguna.admin} admin
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Kompetisi</CardDescription>
          <CardTitle className="text-2xl">{statistik.kompetisi.total}</CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          {statistik.kompetisi.aktif} aktif • {statistik.kompetisi.arsip} arsip
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Rekrutmen &amp; Tim</CardDescription>
          <CardTitle className="text-2xl">{statistik.tim.total} Tim</CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          {statistik.rekrutmen.terbuka} rekrutmen terbuka / {statistik.rekrutmen.total} total
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Kolaborasi</CardDescription>
          <CardTitle className="text-2xl">{statistik.kecocokan.diterima} Match</CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          {statistik.aktivitas.totalPesan} pesan • {statistik.aktivitas.totalNotifikasi} notifikasi
        </CardContent>
      </Card>
    </div>
  );
}
