import { useAuth } from '@/hooks/useAuth';
import { ProfileEditor } from '@/features/profil/ProfileEditor';
import { penggunaService } from '@/services/pengguna-service';
import type { PayloadUbahProfil } from '@/types/auth';

export function ProfilPage() {
  const { pengguna, muatUlangProfil } = useAuth();

  if (!pengguna) return null;

  async function handleSimpan(payload: PayloadUbahProfil) {
    await penggunaService.ubahProfil(payload);
    await muatUlangProfil();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Profil Mahasiswa</h1>
        <p className="text-sm text-muted-foreground">Perbarui data akademik, keahlian, ketersediaan, serta daftar portofolio Anda.</p>
      </div>
      <ProfileEditor pengguna={pengguna} onSimpan={handleSimpan} />
    </div>
  );
}
