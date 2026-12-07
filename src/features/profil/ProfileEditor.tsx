import { Alert } from '@/components/ui/alert';
import { ProfileAcademicForm } from '@/features/profil/ProfileAcademicForm';
import { ProfilePortfolioSection } from '@/features/profil/ProfilePortfolioSection';
import { ProfileStrengthCard } from '@/features/profil/ProfileStrengthCard';
import { useProfileEditor } from '@/hooks/dashboard/useProfileEditor';
import type { PayloadUbahProfil, Pengguna } from '@/types/auth';

interface ProfileEditorProps {
  pengguna: Pengguna;
  onSimpan: (payload: PayloadUbahProfil) => Promise<void>;
}

export function ProfileEditor({ pengguna, onSimpan }: ProfileEditorProps) {
  const editor = useProfileEditor(pengguna, onSimpan);

  return (
    <div className="space-y-6">
      {editor.feedback && <Alert variant={editor.feedback.type}>{editor.feedback.text}</Alert>}
      <ProfileStrengthCard kekuatan={pengguna.kekuatanProfil ?? 0} fieldBelumLengkap={pengguna.fieldBelumLengkap} />
      <ProfileAcademicForm values={editor.academic} saving={editor.saving} onSubmit={(e) => void editor.handleSimpanProfil(e)} />
      <ProfilePortfolioSection
        items={pengguna.portofolio}
        values={editor.portfolio}
        saving={editor.saving}
        onTambah={(e) => void editor.handleTambahPortofolio(e)}
        onHapus={(idItem) => void editor.handleHapusPortofolio(idItem)}
      />
    </div>
  );
}
