import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PasswordInput } from '@/components/ui/password-input';
import { useRegisterForm } from '@/hooks/auth/useRegisterForm';
import type { PayloadDaftar } from '@/types/auth';

export function RegisterForm({ onSubmit }: { onSubmit: (payload: PayloadDaftar) => Promise<void> }) {
  const form = useRegisterForm(onSubmit);

  return (
    <div className="w-full max-w-lg space-y-5">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-extrabold tracking-tight">Buat Akun</h1>
        <p className="text-sm text-muted-foreground">Lengkapi profil akademik mahasiswa.</p>
      </div>

      <form onSubmit={(e) => void form.handleSubmit(e)} className="space-y-3.5">
        {form.error && <Alert variant="destructive">{form.error}</Alert>}

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="reg-nama">Nama Lengkap</Label>
            <Input id="reg-nama" required value={form.namaLengkap} onChange={(e) => form.setNamaLengkap(e.target.value)} placeholder="Achmad Faiz" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="reg-email">Email</Label>
            <Input id="reg-email" type="email" required value={form.email} onChange={(e) => form.setEmail(e.target.value)} placeholder="nama@mhs.mdp.ac.id" />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="reg-univ">Universitas</Label>
            <Input id="reg-univ" required value={form.universitas} onChange={(e) => form.setUniversitas(e.target.value)} placeholder="Universitas MDP" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="reg-fakultas">Fakultas</Label>
            <Input id="reg-fakultas" required value={form.fakultas} onChange={(e) => form.setFakultas(e.target.value)} placeholder="Ilmu Komputer" />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="reg-jurusan">Jurusan</Label>
            <Input id="reg-jurusan" required value={form.jurusan} onChange={(e) => form.setJurusan(e.target.value)} placeholder="Sistem Informasi" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="reg-sandi">Kata Sandi</Label>
            <PasswordInput id="reg-sandi" required minLength={8} showStrength autoComplete="new-password" value={form.kataSandi} onChange={(e) => form.setKataSandi(e.target.value)} placeholder="Min. 8 karakter" />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="reg-spesialisasi">Spesialisasi</Label>
            <Input id="reg-spesialisasi" value={form.spesialisasi} onChange={(e) => form.setSpesialisasi(e.target.value)} placeholder="Frontend / UI/UX" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="reg-keahlian">Keahlian</Label>
            <Input id="reg-keahlian" value={form.keahlianInput} onChange={(e) => form.setKeahlianInput(e.target.value)} placeholder="React, TypeScript, Node.js" />
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={form.submitting}>
          {form.submitting ? 'Mendaftarkan...' : 'Daftar'}
          {!form.submitting && <ArrowRight className="h-4 w-4" />}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Sudah punya akun? <Link to="/login" className="font-semibold text-brand-ink hover:underline">Masuk</Link>
        </p>
      </form>
    </div>
  );
}
