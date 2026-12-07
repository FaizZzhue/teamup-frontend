import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useApplyRecruitmentForm } from '@/hooks/dashboard/useApplyRecruitmentForm';
import type { PayloadLamarRekrutmen, PeranDibutuhkan } from '@/types/dashboard/rekrutmen';

interface ApplyRecruitmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  peranTersedia: PeranDibutuhkan[];
  onSubmit: (payload: PayloadLamarRekrutmen) => Promise<void>;
}

function ApplyRecruitmentForm({ peranKosong, onCancel, onSubmit }: { peranKosong: PeranDibutuhkan[]; onCancel: () => void; onSubmit: (payload: PayloadLamarRekrutmen) => Promise<void> }) {
  const form = useApplyRecruitmentForm({ peranKosong, onCancel, onSubmit });

  return (
    <form onSubmit={(e) => void form.handleSubmit(e)} className="space-y-4">
      {form.error && <Alert variant="destructive">{form.error}</Alert>}

      <div className="space-y-1.5">
        <Label htmlFor="apply-role">Peran yang Dilamar</Label>
        <Select id="apply-role" required value={form.peranDilamar} onChange={(e) => form.setPeranDilamar(e.target.value)}>
          {peranKosong.map((item) => <option key={item._id || item.namaPeran} value={item.namaPeran}>{item.namaPeran} (sisa {item.kuota - item.terisi} slot)</option>)}
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="apply-pitch">Pesan Motivasi</Label>
        <Textarea id="apply-pitch" required value={form.pesanMotivasi} onChange={(e) => form.setPesanMotivasi(e.target.value)} placeholder="Ceritakan pengalaman relevan dan kontribusi yang bisa Anda berikan..." />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="apply-portofolio">Tautan Portofolio (Opsional, http/https)</Label>
        <Input id="apply-portofolio" type="url" value={form.tautanPortofolio} onChange={(e) => form.setTautanPortofolio(e.target.value)} placeholder="https://github.com/username/proyek" />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>Batal</Button>
        <Button type="submit" disabled={form.submitting || peranKosong.length === 0}>{form.submitting ? 'Mengirim...' : 'Kirim Lamaran'}</Button>
      </div>
    </form>
  );
}

export function ApplyRecruitmentDialog({ open, onOpenChange, peranTersedia, onSubmit }: ApplyRecruitmentDialogProps) {
  const peranKosong = peranTersedia.filter((r) => r.terisi < r.kuota);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Lamar Peran di Tim</DialogTitle>
          <DialogDescription>Kirim motivasi dan tautan portofolio kepada ketua tim.</DialogDescription>
        </DialogHeader>
        {open && (
          <ApplyRecruitmentForm
            key={peranKosong.map((r) => r.namaPeran).join(',')}
            peranKosong={peranKosong}
            onCancel={() => onOpenChange(false)}
            onSubmit={onSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
