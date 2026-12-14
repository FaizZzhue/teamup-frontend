import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '@/lib/api-client';
import { kompresFotoProfil } from '@/lib/image-compress';
import type { PayloadUbahProfil, Pengguna } from '@/types/auth';
import type { ProfileFeedback } from '@/types/dashboard/ui';

export function useProfileEditor(pengguna: Pengguna, onSimpan: (payload: PayloadUbahProfil) => Promise<void>) {
  const [namaLengkap, setNamaLengkap] = useState(pengguna.namaLengkap);
  const [universitas, setUniversitas] = useState(pengguna.universitas);
  const [fakultas, setFakultas] = useState(pengguna.fakultas);
  const [jurusan, setJurusan] = useState(pengguna.jurusan);
  const [spesialisasi, setSpesialisasi] = useState(pengguna.spesialisasi);
  const [bio, setBio] = useState(pengguna.bio);
  const [keahlianInput, setKeahlianInput] = useState((pengguna.keahlian ?? []).join(', '));
  const [tersedia, setTersedia] = useState(pengguna.tersedia);

  const [judulPorto, setJudulPorto] = useState('');
  const [kategoriPorto, setKategoriPorto] = useState('Pengembangan Web');
  const [tautanPorto, setTautanPorto] = useState('');
  const [deskripsiPorto, setDeskripsiPorto] = useState('');

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<ProfileFeedback | null>(null);

  async function handleSimpanProfil(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      const keahlian = keahlianInput.split(',').map((s) => s.trim()).filter(Boolean);
      await onSimpan({ namaLengkap: namaLengkap.trim(), universitas: universitas.trim(), fakultas: fakultas.trim(), jurusan: jurusan.trim(), spesialisasi: spesialisasi.trim(), bio: bio.trim(), keahlian, tersedia });
      setFeedback({ type: 'success', text: 'Profil berhasil diperbarui.' });
      toast.success('Profil diperbarui.');
    } catch (err) {
      setFeedback({ type: 'destructive', text: getErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  }

  async function handleTambahPortofolio(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      await onSimpan({ tambahPortofolio: { judul: judulPorto.trim(), kategori: kategoriPorto.trim(), tautan: tautanPorto.trim(), deskripsi: deskripsiPorto.trim() } });
      setJudulPorto('');
      setTautanPorto('');
      setDeskripsiPorto('');
      setFeedback({ type: 'success', text: 'Item portofolio berhasil ditambahkan.' });
      toast.success('Portofolio ditambahkan.');
    } catch (err) {
      setFeedback({ type: 'destructive', text: getErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  }

  async function handleHapusPortofolio(idItem: string) {
    setFeedback(null);
    setSaving(true);
    try {
      await onSimpan({ hapusIdPortofolio: idItem });
      setFeedback({ type: 'success', text: 'Item portofolio berhasil dihapus.' });
      toast.success('Portofolio dihapus.');
    } catch (err) {
      setFeedback({ type: 'destructive', text: getErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  }

  async function handleUnggahFoto(file: File) {
    setFeedback(null);
    setSaving(true);
    try {
      const fotoProfil = await kompresFotoProfil(file);
      await onSimpan({ fotoProfil });
      setFeedback({ type: 'success', text: 'Foto profil berhasil diperbarui.' });
      toast.success('Foto profil diperbarui.');
    } catch (err) {
      const msg = getErrorMessage(err);
      setFeedback({ type: 'destructive', text: msg });
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  async function handleSimpanUrlFoto(url: string) {
    setFeedback(null);
    setSaving(true);
    try {
      await onSimpan({ fotoProfil: url });
      setFeedback({ type: 'success', text: 'Foto profil berhasil diperbarui.' });
      toast.success('Foto profil diperbarui.');
    } catch (err) {
      const msg = getErrorMessage(err);
      setFeedback({ type: 'destructive', text: msg });
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  async function handleHapusFoto() {
    setFeedback(null);
    setSaving(true);
    try {
      await onSimpan({ fotoProfil: '' });
      setFeedback({ type: 'success', text: 'Foto profil berhasil dihapus.' });
      toast.success('Foto profil dihapus.');
    } catch (err) {
      const msg = getErrorMessage(err);
      setFeedback({ type: 'destructive', text: msg });
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  return {
    academic: { namaLengkap, setNamaLengkap, universitas, setUniversitas, fakultas, setFakultas, jurusan, setJurusan, spesialisasi, setSpesialisasi, bio, setBio, keahlianInput, setKeahlianInput, tersedia, setTersedia },
    portfolio: { judulPorto, setJudulPorto, kategoriPorto, setKategoriPorto, tautanPorto, setTautanPorto, deskripsiPorto, setDeskripsiPorto },
    saving,
    feedback,
    handleSimpanProfil,
    handleTambahPortofolio,
    handleHapusPortofolio,
    handleUnggahFoto,
    handleSimpanUrlFoto,
    handleHapusFoto,
  };
}
