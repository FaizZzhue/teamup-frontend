import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { PortofolioItem } from '@/types/auth';

interface ProfilePortfolioSectionProps {
  items: PortofolioItem[];
  values: {
    judulPorto: string; setJudulPorto: (v: string) => void;
    kategoriPorto: string; setKategoriPorto: (v: string) => void;
    tautanPorto: string; setTautanPorto: (v: string) => void;
    deskripsiPorto: string; setDeskripsiPorto: (v: string) => void;
  };
  saving: boolean;
  onTambah: (e: FormEvent) => void;
  onHapus: (idItem: string) => void;
}

export function ProfilePortfolioSection({ items, values, saving, onTambah, onHapus }: ProfilePortfolioSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Portofolio Proyek ({items.length})</CardTitle>
        <CardDescription>Tambahkan tautan karya terbaik untuk mendukung lamaran tim.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {items.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item._id || item.judul} className="flex flex-col justify-between rounded-lg border border-border p-3.5">
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium">{item.judul}</p>
                    <Badge variant="secondary">{item.kategori}</Badge>
                  </div>
                  {item.deskripsi && <p className="text-xs text-muted-foreground">{item.deskripsi}</p>}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <a href={item.tautan} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink hover:underline">
                    Buka Tautan <ExternalLink className="h-3 w-3" />
                  </a>
                  {item._id && (
                    <Button type="button" variant="ghost" size="icon" disabled={saving} aria-label={`Hapus portofolio ${item.judul}`} onClick={() => onHapus(item._id!)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={onTambah} className="space-y-3 rounded-lg border border-dashed border-border p-4">
          <p className="text-sm font-medium">Tambah Portofolio Baru</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Input required placeholder="Judul proyek" value={values.judulPorto} onChange={(e) => values.setJudulPorto(e.target.value)} />
            <Input required placeholder="Kategori (mis. Web / UI/UX)" value={values.kategoriPorto} onChange={(e) => values.setKategoriPorto(e.target.value)} />
            <Input required type="url" placeholder="https://github.com/..." value={values.tautanPorto} onChange={(e) => values.setTautanPorto(e.target.value)} />
          </div>
          <Input placeholder="Deskripsi singkat (opsional)" value={values.deskripsiPorto} onChange={(e) => values.setDeskripsiPorto(e.target.value)} />
          <Button type="submit" size="sm" variant="outline" disabled={saving}>
            <Plus className="h-4 w-4" />
            Tambah Portofolio
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
