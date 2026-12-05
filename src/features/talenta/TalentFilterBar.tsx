import { RotateCcw, Search } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface TalentFilterBarProps {
  cariInput: string;
  keahlianInput: string;
  universitasInput: string;
  skorMinimalInput: string;
  hanyaTersedia: boolean;
  onCariChange: (v: string) => void;
  onKeahlianChange: (v: string) => void;
  onUniversitasChange: (v: string) => void;
  onSkorMinimalChange: (v: string) => void;
  onHanyaTersediaChange: (v: boolean) => void;
  onReset: () => void;
  onSubmit: (e: FormEvent) => void;
}

export function TalentFilterBar({ cariInput, keahlianInput, universitasInput, skorMinimalInput, hanyaTersedia, onCariChange, onKeahlianChange, onUniversitasChange, onSkorMinimalChange, onHanyaTersediaChange, onReset, onSubmit }: TalentFilterBarProps) {
  const adaFilter = Boolean(cariInput.trim() || keahlianInput.trim() || universitasInput.trim() || skorMinimalInput.trim() || !hanyaTersedia);

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-xs">
      <div className="grid gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Cari nama, spesialisasi, bio..." value={cariInput} onChange={(e) => onCariChange(e.target.value)} />
        </div>
        <Input className="sm:col-span-3" placeholder="Keahlian (mis. React,Node.js)" value={keahlianInput} onChange={(e) => onKeahlianChange(e.target.value)} />
        <Input className="sm:col-span-3" placeholder="Universitas..." value={universitasInput} onChange={(e) => onUniversitasChange(e.target.value)} />
        <Input className="sm:col-span-2" type="number" min={0} max={100} placeholder="Skor min %" value={skorMinimalInput} onChange={(e) => onSkorMinimalChange(e.target.value)} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
          <input type="checkbox" checked={hanyaTersedia} onChange={(e) => onHanyaTersediaChange(e.target.checked)} className="h-4 w-4 rounded border-input accent-primary" />
          Hanya tampilkan mahasiswa yang tersedia
        </label>
        <div className="flex gap-2">
          {adaFilter && (
            <Button type="button" size="sm" variant="outline" onClick={onReset}>
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          )}
          <Button type="submit" size="sm">Terapkan Filter</Button>
        </div>
      </div>
    </form>
  );
}
