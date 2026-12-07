import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { KATEGORI_KOMPETISI_UMUM } from '@/constants/dashboard/navigation';
import { useCompetitionForm } from '@/hooks/dashboard/useCompetitionForm';
import type { Kompetisi, PayloadKompetisi, StatusKompetisi } from '@/types/dashboard/kompetisi';

interface CompetitionFormProps {
  initialData?: Kompetisi | null;
  onCancel: () => void;
  onSubmit: (payload: PayloadKompetisi) => Promise<void>;
}

export function CompetitionForm({ initialData, onCancel, onSubmit }: CompetitionFormProps) {
  const form = useCompetitionForm({ initialData, onCancel, onSubmit });

  return (
    <form onSubmit={(e) => void form.handleSubmit(e)} className="space-y-3.5">
      {form.error && <Alert variant="destructive">{form.error}</Alert>}

      <div className="space-y-1">
        <Label htmlFor="comp-nama">Nama Kompetisi</Label>
        <Input id="comp-nama" required value={form.nama} onChange={(e) => form.setNama(e.target.value)} placeholder="Hackathon Sistem Informasi Nasional 2026" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="comp-org">Penyelenggara</Label>
          <Input id="comp-org" required value={form.penyelenggara} onChange={(e) => form.setPenyelenggara(e.target.value)} placeholder="Universitas MDP" />
        </div>
        <div className="space-y-1">
          <Label htmlFor="comp-kat">Kategori</Label>
          <Input id="comp-kat" required list="kategori-umum" value={form.kategori} onChange={(e) => form.setKategori(e.target.value)} />
          <datalist id="kategori-umum">
            {KATEGORI_KOMPETISI_UMUM.map((item) => <option key={item} value={item} />)}
          </datalist>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="comp-hadiah">Total Hadiah</Label>
          <Input id="comp-hadiah" value={form.totalHadiah} onChange={(e) => form.setTotalHadiah(e.target.value)} placeholder="Rp 50.000.000" />
        </div>
        <div className="space-y-1">
          <Label htmlFor="comp-status">Status Kurasi</Label>
          <Select id="comp-status" value={form.status} onChange={(e) => form.setStatus(e.target.value as StatusKompetisi)}>
            <option value="aktif">Aktif</option>
            <option value="arsip">Arsip</option>
          </Select>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="comp-mulai">Tanggal Mulai Daftar</Label>
          <Input id="comp-mulai" type="date" value={form.tanggalMulaiDaftar} onChange={(e) => form.setTanggalMulaiDaftar(e.target.value)} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="comp-batas">Batas Pendaftaran</Label>
          <Input id="comp-batas" type="date" required value={form.batasPendaftaran} onChange={(e) => form.setBatasPendaftaran(e.target.value)} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="comp-min">Anggota Tim Minimal</Label>
          <Input id="comp-min" type="number" min={1} required value={form.minimal} onChange={(e) => form.setMinimal(Number(e.target.value))} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="comp-max">Anggota Tim Maksimal</Label>
          <Input id="comp-max" type="number" min={1} required value={form.maksimal} onChange={(e) => form.setMaksimal(Number(e.target.value))} />
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="comp-desc">Deskripsi</Label>
        <Textarea id="comp-desc" required value={form.deskripsi} onChange={(e) => form.setDeskripsi(e.target.value)} placeholder="Ringkasan tema, ketentuan, dan syarat lomba..." />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Batal</Button>
        <Button type="submit" disabled={form.submitting}>{form.submitting ? 'Menyimpan...' : initialData ? 'Simpan Perubahan' : 'Buat Kompetisi'}</Button>
      </div>
    </form>
  );
}
