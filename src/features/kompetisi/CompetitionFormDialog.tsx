import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CompetitionForm } from '@/features/kompetisi/CompetitionForm';
import type { Kompetisi, PayloadKompetisi } from '@/types/dashboard/kompetisi';

interface CompetitionFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: Kompetisi | null;
  onSubmit: (payload: PayloadKompetisi) => Promise<void>;
}

export function CompetitionFormDialog({ open, onOpenChange, initialData, onSubmit }: CompetitionFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initialData ? 'Ubah Data Kompetisi' : 'Tambah Kompetisi Baru'}</DialogTitle>
          <DialogDescription>Form khusus admin untuk mengelola katalog kompetisi TEAMUP.</DialogDescription>
        </DialogHeader>
        {open && <CompetitionForm key={initialData?._id ?? 'baru'} initialData={initialData} onCancel={() => onOpenChange(false)} onSubmit={onSubmit} />}
      </DialogContent>
    </Dialog>
  );
}
