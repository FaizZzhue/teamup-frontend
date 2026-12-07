import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { OPSI_KOMITMEN } from '@/constants/dashboard/navigation';
import { RoleRequirementRows } from '@/features/rekrutmen/RoleRequirementRows';
import { useCreateRecruitmentForm } from '@/hooks/dashboard/useCreateRecruitmentForm';
import type { Kompetisi } from '@/types/dashboard/kompetisi';
import type { PayloadBuatRekrutmen, TingkatKomitmen } from '@/types/dashboard/rekrutmen';

interface CreateRecruitmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  daftarKompetisi: Kompetisi[];
  defaultKompetisiId?: string;
  onSubmit: (payload: PayloadBuatRekrutmen) => Promise<void>;
}

function CreateRecruitmentForm({ daftarKompetisi, defaultKompetisiId, onCancel, onSubmit }: { daftarKompetisi: Kompetisi[]; defaultKompetisiId?: string; onCancel: () => void; onSubmit: (payload: PayloadBuatRekrutmen) => Promise<void> }) {
  const form = useCreateRecruitmentForm({ daftarKompetisi, defaultKompetisiId, onCancel, onSubmit });

  return (
    <form onSubmit={(e) => void form.handleSubmit(e)} className="space-y-3.5">
      {form.error && <Alert variant="destructive">{form.error}</Alert>}

      <div className="space-y-1">
        <Label htmlFor="rec-kompetisi">Kompetisi Terkait</Label>
        <Select id="rec-kompetisi" required value={form.kompetisi} onChange={(e) => form.setKompetisi(e.target.value)}>
          <option value="">-- Pilih Kompetisi --</option>
          {daftarKompetisi.map((item) => <option key={item._id} value={item._id}>{item.nama} ({item.kategori})</option>)}
        </Select>
      </div>

      <div className="space-y-1">
        <Label htmlFor="rec-judul">Judul Rekrutmen</Label>
        <Input id="rec-judul" required value={form.judul} onChange={(e) => form.setJudul(e.target.value)} placeholder="Cari Frontend & UI/UX untuk Hackathon" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="rec-tim">Nama Tim Awal</Label>
          <Input id="rec-tim" value={form.namaTim} onChange={(e) => form.setNamaTim(e.target.value)} placeholder="Tim Padu Berdaya" />
        </div>
        <div className="space-y-1">
          <Label htmlFor="rec-peran-ketua">Peran Anda di Tim</Label>
          <Input id="rec-peran-ketua" value={form.peranKetua} onChange={(e) => form.setPeranKetua(e.target.value)} placeholder="Pengembang Backend" />
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="rec-komitmen">Tingkat Komitmen</Label>
        <Select id="rec-komitmen" value={form.komitmen} onChange={(e) => form.setKomitmen(e.target.value as TingkatKomitmen)}>
          {OPSI_KOMITMEN.map((item) => <option key={item} value={item}>{item}</option>)}
        </Select>
      </div>

      <div className="space-y-1">
        <Label htmlFor="rec-desc">Deskripsi Proyek / Tim</Label>
        <Textarea id="rec-desc" required value={form.deskripsi} onChange={(e) => form.setDeskripsi(e.target.value)} placeholder="Jelaskan gagasan proyek dan target kompetisi..." />
      </div>

      <RoleRequirementRows peranList={form.peranList} onUpdate={form.updatePeran} onAdd={form.tambahBarisPeran} onRemove={form.hapusBarisPeran} />

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Batal</Button>
        <Button type="submit" disabled={form.submitting}>{form.submitting ? 'Membuat...' : 'Publikasikan Rekrutmen'}</Button>
      </div>
    </form>
  );
}

export function CreateRecruitmentDialog({ open, onOpenChange, daftarKompetisi, defaultKompetisiId, onSubmit }: CreateRecruitmentDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Buat Lowongan Rekrutmen &amp; Tim Awal</DialogTitle>
          <DialogDescription>Membuat lowongan rekrutmen akan otomatis membentuk ruang kerja tim baru dengan Anda sebagai ketua.</DialogDescription>
        </DialogHeader>
        {open && (
          <CreateRecruitmentForm
            key={defaultKompetisiId || daftarKompetisi[0]?._id || 'form'}
            daftarKompetisi={daftarKompetisi}
            defaultKompetisiId={defaultKompetisiId}
            onCancel={() => onOpenChange(false)}
            onSubmit={onSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
