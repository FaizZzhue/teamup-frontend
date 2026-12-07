import { RotateCcw, Search } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { KATEGORI_KOMPETISI_UMUM, OPSI_KOMITMEN } from '@/constants/dashboard/navigation';
import type { TingkatKomitmen } from '@/types/dashboard/rekrutmen';

interface RecruitmentFilterBarProps {
  cariInput: string;
  kategori: string;
  komitmen: TingkatKomitmen | '';
  status: 'terbuka' | 'ditutup' | 'semua';
  onCariChange: (v: string) => void;
  onKategoriChange: (v: string) => void;
  onKomitmenChange: (v: TingkatKomitmen | '') => void;
  onStatusChange: (v: 'terbuka' | 'ditutup' | 'semua') => void;
  onReset: () => void;
  onSubmit: (e: FormEvent) => void;
}

export function RecruitmentFilterBar({ cariInput, kategori, komitmen, status, onCariChange, onKategoriChange, onKomitmenChange, onStatusChange, onReset, onSubmit }: RecruitmentFilterBarProps) {
  const adaFilter = Boolean(cariInput.trim() || kategori || komitmen || status !== 'terbuka');

  return (
    <form onSubmit={onSubmit} className="grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-xs sm:grid-cols-12">
      <div className="relative sm:col-span-3">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-9" placeholder="Cari peran, keahlian, judul..." value={cariInput} onChange={(e) => onCariChange(e.target.value)} />
      </div>
      <div className="sm:col-span-3">
        <Select aria-label="Filter kategori kompetisi" value={kategori} onChange={(e) => onKategoriChange(e.target.value)}>
          <option value="">Semua Kategori</option>
          {KATEGORI_KOMPETISI_UMUM.map((item) => <option key={item} value={item}>{item}</option>)}
        </Select>
      </div>
      <div className="sm:col-span-2">
        <Select aria-label="Filter komitmen" value={komitmen} onChange={(e) => onKomitmenChange(e.target.value as TingkatKomitmen | '')}>
          <option value="">Semua Komitmen</option>
          {OPSI_KOMITMEN.map((item) => <option key={item} value={item}>{item}</option>)}
        </Select>
      </div>
      <div className="sm:col-span-2">
        <Select aria-label="Filter status" value={status} onChange={(e) => onStatusChange(e.target.value as 'terbuka' | 'ditutup' | 'semua')}>
          <option value="terbuka">Terbuka</option>
          <option value="ditutup">Ditutup</option>
          <option value="semua">Semua</option>
        </Select>
      </div>
      <div className="flex gap-1.5 sm:col-span-2">
        <Button type="submit" className="flex-1">Cari</Button>
        {adaFilter && (
          <Button type="button" variant="outline" size="icon" onClick={onReset} title="Reset filter" aria-label="Reset filter">
            <RotateCcw className="h-4 w-4" />
          </Button>
        )}
      </div>
    </form>
  );
}
