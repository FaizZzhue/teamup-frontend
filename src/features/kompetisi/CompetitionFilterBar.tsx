import { RotateCcw, Search } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { KATEGORI_KOMPETISI_UMUM } from '@/constants/dashboard/navigation';
import { cn } from '@/lib/utils';

interface CompetitionFilterBarProps {
  cariInput: string;
  kategori: string;
  status: 'aktif' | 'arsip' | 'semua';
  onCariChange: (v: string) => void;
  onKategoriChange: (v: string) => void;
  onStatusChange: (v: 'aktif' | 'arsip' | 'semua') => void;
  onReset: () => void;
  onSubmit: (e: FormEvent) => void;
}

export function CompetitionFilterBar({ cariInput, kategori, status, onCariChange, onKategoriChange, onStatusChange, onReset, onSubmit }: CompetitionFilterBarProps) {
  const adaFilter = Boolean(cariInput.trim() || kategori || status !== 'aktif');

  return (
    <div className="space-y-3">
      <form onSubmit={onSubmit} className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Cari kompetisi..." value={cariInput} onChange={(e) => onCariChange(e.target.value)} />
        </div>
        <Select aria-label="Filter status" className="w-32" value={status} onChange={(e) => onStatusChange(e.target.value as 'aktif' | 'arsip' | 'semua')}>
          <option value="aktif">Aktif</option>
          <option value="arsip">Arsip</option>
          <option value="semua">Semua</option>
        </Select>
        <Button type="submit" size="sm">Cari</Button>
        {adaFilter && (
          <Button type="button" variant="ghost" size="icon" onClick={onReset} title="Reset" aria-label="Reset filter">
            <RotateCcw className="h-4 w-4" />
          </Button>
        )}
      </form>

      <div className="flex flex-wrap gap-1.5">
        {['', ...KATEGORI_KOMPETISI_UMUM].map((item) => {
          const aktif = kategori === item;
          return (
            <button
              key={item || 'semua'}
              type="button"
              onClick={() => onKategoriChange(item)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition-all cursor-pointer',
                aktif ? 'border-primary bg-primary text-primary-foreground shadow-xs' : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground',
              )}
            >
              {item || 'Semua'}
            </button>
          );
        })}
      </div>
    </div>
  );
}
