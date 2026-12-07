import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { DraftPeran } from '@/types/dashboard/rekrutmen';

interface RoleRequirementRowsProps {
  peranList: DraftPeran[];
  onUpdate: (index: number, patch: Partial<DraftPeran>) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

export function RoleRequirementRows({ peranList, onUpdate, onAdd, onRemove }: RoleRequirementRowsProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>Peran Dibutuhkan</Label>
        <Button type="button" size="sm" variant="outline" onClick={onAdd}>
          <Plus className="h-3.5 w-3.5" />
          Tambah Peran
        </Button>
      </div>
      <div className="space-y-2">
        {peranList.map((item, idx) => (
          <div key={idx} className="grid grid-cols-12 gap-2 rounded-lg border border-border p-2.5">
            <Input className="col-span-5" required placeholder="Nama peran" value={item.namaPeran} onChange={(e) => onUpdate(idx, { namaPeran: e.target.value })} />
            <Input className="col-span-4" placeholder="Skill (koma)" value={item.keahlian} onChange={(e) => onUpdate(idx, { keahlian: e.target.value })} />
            <Input className="col-span-2" type="number" min={1} required value={item.kuota} onChange={(e) => onUpdate(idx, { kuota: Number(e.target.value) })} />
            <Button type="button" variant="ghost" size="icon" className="col-span-1" disabled={peranList.length === 1} aria-label="Hapus peran" onClick={() => onRemove(idx)}>
              <Trash2 className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
