import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface ProfileAcademicFormProps {
  values: {
    namaLengkap: string; setNamaLengkap: (v: string) => void;
    universitas: string; setUniversitas: (v: string) => void;
    fakultas: string; setFakultas: (v: string) => void;
    jurusan: string; setJurusan: (v: string) => void;
    spesialisasi: string; setSpesialisasi: (v: string) => void;
    bio: string; setBio: (v: string) => void;
    keahlianInput: string; setKeahlianInput: (v: string) => void;
    tersedia: boolean; setTersedia: (v: boolean) => void;
  };
  saving: boolean;
  onSubmit: (e: FormEvent) => void;
}

export function ProfileAcademicForm({ values, saving, onSubmit }: ProfileAcademicFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Informasi Akademik &amp; Keahlian</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="prof-nama">Nama Lengkap</Label>
              <Input id="prof-nama" required value={values.namaLengkap} onChange={(e) => values.setNamaLengkap(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-univ">Universitas</Label>
              <Input id="prof-univ" required value={values.universitas} onChange={(e) => values.setUniversitas(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-fak">Fakultas</Label>
              <Input id="prof-fak" value={values.fakultas} onChange={(e) => values.setFakultas(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-jur">Jurusan</Label>
              <Input id="prof-jur" value={values.jurusan} onChange={(e) => values.setJurusan(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="prof-spes">Spesialisasi</Label>
              <Input id="prof-spes" value={values.spesialisasi} onChange={(e) => values.setSpesialisasi(e.target.value)} placeholder="Pengembang Fullstack" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-keahlian">Keahlian (pisahkan koma)</Label>
              <Input id="prof-keahlian" value={values.keahlianInput} onChange={(e) => values.setKeahlianInput(e.target.value)} placeholder="React, Node.js, MongoDB" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prof-bio">Bio Singkat</Label>
            <Textarea id="prof-bio" value={values.bio} onChange={(e) => values.setBio(e.target.value)} placeholder="Ceritakan minat lomba dan pengalaman proyek Anda..." />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={values.tersedia} onChange={(e) => values.setTersedia(e.target.checked)} className="h-4 w-4 rounded border-input accent-primary" />
            <span>Tersedia untuk diundang bergabung ke tim kompetisi</span>
          </label>

          <Button type="submit" disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan Profil'}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
