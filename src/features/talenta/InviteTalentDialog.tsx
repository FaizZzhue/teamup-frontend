import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useInviteTalentForm } from '@/hooks/dashboard/useInviteTalentForm';
import type { KandidatTalenta } from '@/types/auth';
import type { PayloadUndangKecocokan } from '@/types/dashboard/kecocokan';
import type { Rekrutmen } from '@/types/dashboard/rekrutmen';
import type { Tim } from '@/types/dashboard/tim';

interface InviteTalentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kandidat: KandidatTalenta | null;
  timSayaSebagaiKetua: Tim[];
  rekrutmenSaya: Rekrutmen[];
  onSubmit: (payload: PayloadUndangKecocokan) => Promise<void>;
}

function InviteTalentForm({ kandidat, timSayaSebagaiKetua, rekrutmenSaya, onCancel, onSubmit }: { kandidat: KandidatTalenta; timSayaSebagaiKetua: Tim[]; rekrutmenSaya: Rekrutmen[]; onCancel: () => void; onSubmit: (payload: PayloadUndangKecocokan) => Promise<void> }) {
  const form = useInviteTalentForm({ kandidat, timSayaSebagaiKetua, rekrutmenSaya, onCancel, onSubmit });

  return (
    <form onSubmit={(e) => void form.handleSubmit(e)} className="space-y-4">
      {form.error && <Alert variant="destructive">{form.error}</Alert>}

      <div className="space-y-1.5">
        <Label htmlFor="inv-tim">Pilih Tim (Sebagai Ketua)</Label>
        <Select id="inv-tim" value={form.idTim} onChange={(e) => form.setIdTim(e.target.value)}>
          <option value="">-- Tidak pilih tim --</option>
          {timSayaSebagaiKetua.map((t) => <option key={t._id} value={t._id}>{t.nama}</option>)}
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="inv-rec">Pilih Rekrutmen (Opsional jika Tim sudah dipilih)</Label>
        <Select id="inv-rec" value={form.idRekrutmen} onChange={(e) => form.setIdRekrutmen(e.target.value)}>
          <option value="">-- Tidak pilih rekrutmen --</option>
          {rekrutmenSaya.map((r) => <option key={r._id} value={r._id}>{r.judul}</option>)}
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="inv-pesan">Pesan Undangan</Label>
        <Textarea id="inv-pesan" value={form.pesan} onChange={(e) => form.setPesan(e.target.value)} placeholder="Ceritakan alasan Anda mengundang kandidat ini..." />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>Batal</Button>
        <Button type="submit" disabled={form.submitting}>{form.submitting ? 'Mengirim...' : 'Kirim Undangan'}</Button>
      </div>
    </form>
  );
}

export function InviteTalentDialog({ open, onOpenChange, kandidat, timSayaSebagaiKetua, rekrutmenSaya, onSubmit }: InviteTalentDialogProps) {
  const tidakAdaKonteks = timSayaSebagaiKetua.length === 0 && rekrutmenSaya.length === 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Undang {kandidat?.namaLengkap ?? 'Kandidat'}</DialogTitle>
          <DialogDescription>Undangan kecocokan hanya dapat dikirim oleh ketua tim/pemilik rekrutmen dan wajib menyertakan Tim atau Rekrutmen.</DialogDescription>
        </DialogHeader>
        {tidakAdaKonteks ? (
          <Alert variant="destructive">
            Anda belum menjadi ketua pada tim atau rekrutmen mana pun. Buat postingan rekrutmen terlebih dahulu di halaman Rekrutmen agar tim awal terbentuk.
          </Alert>
        ) : (
          open && kandidat && (
            <InviteTalentForm
              key={kandidat._id}
              kandidat={kandidat}
              timSayaSebagaiKetua={timSayaSebagaiKetua}
              rekrutmenSaya={rekrutmenSaya}
              onCancel={() => onOpenChange(false)}
              onSubmit={onSubmit}
            />
          )
        )}
      </DialogContent>
    </Dialog>
  );
}
