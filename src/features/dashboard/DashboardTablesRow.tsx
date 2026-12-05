import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatTanggal, hitungSisaHari } from '@/lib/formatters';
import type { Kompetisi } from '@/types/kompetisi';
import type { Rekrutmen } from '@/types/rekrutmen';

interface DashboardTablesRowProps {
  kompetisi: Kompetisi[];
  rekrutmen: Rekrutmen[];
}

export function DashboardTablesRow({ kompetisi, rekrutmen }: DashboardTablesRowProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="overflow-hidden lg:col-span-7">
        <CardHeader className="flex-row items-center justify-between border-b border-border py-3.5">
          <CardTitle className="text-sm font-bold">Kompetisi Terdekat</CardTitle>
          <Link to="/kompetisi" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
            Lihat Semua <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-muted-foreground">
                  <th className="px-4 py-2.5 font-medium">Kompetisi</th>
                  <th className="px-4 py-2.5 font-medium">Kategori</th>
                  <th className="px-4 py-2.5 font-medium">Hadiah</th>
                  <th className="px-4 py-2.5 text-right font-medium">Batas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {kompetisi.slice(0, 5).map((item) => (
                  <tr key={item._id} className="transition-colors hover:bg-muted/40">
                    <td className="px-4 py-3 font-medium">
                      <Link to={`/kompetisi/${item._id}`} className="hover:text-primary">{item.nama}</Link>
                    </td>
                    <td className="px-4 py-3"><Badge variant="secondary">{item.kategori}</Badge></td>
                    <td className="px-4 py-3 text-muted-foreground">{item.totalHadiah || '-'}</td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      <span className="block font-medium text-foreground">{formatTanggal(item.batasPendaftaran)}</span>
                      <span className="text-[11px] text-primary">{hitungSisaHari(item.batasPendaftaran)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden lg:col-span-5">
        <CardHeader className="flex-row items-center justify-between border-b border-border py-3.5">
          <CardTitle className="text-sm font-bold">Rekrutmen Terbaru</CardTitle>
          <Link to="/rekrutmen" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
            Lihat Semua <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </CardHeader>
        <CardContent className="divide-y divide-border p-0">
          {rekrutmen.slice(0, 4).map((item) => {
            const comp = typeof item.kompetisi === 'object' ? item.kompetisi : null;
            return (
              <Link key={item._id} to={`/rekrutmen/${item._id}`} className="block space-y-1.5 px-4 py-3 transition-colors hover:bg-muted/40">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-xs font-semibold">{item.judul}</p>
                  <Badge variant="outline" className="shrink-0">{item.komitmen}</Badge>
                </div>
                {comp && <p className="truncate text-[11px] text-primary">{comp.nama}</p>}
                <div className="flex flex-wrap gap-1">
                  {item.peranDibutuhkan.slice(0, 3).map((r) => (
                    <Badge key={r._id || r.namaPeran} variant="muted" className="tabular-nums">{r.namaPeran} {r.terisi}/{r.kuota}</Badge>
                  ))}
                </div>
              </Link>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
