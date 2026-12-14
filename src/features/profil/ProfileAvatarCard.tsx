import { Camera, Link2, Trash2 } from 'lucide-react';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { UserAvatar } from '@/components/ui/user-avatar';

interface ProfileAvatarCardProps {
  namaLengkap: string;
  fotoProfil?: string;
  saving: boolean;
  onUploadFile: (file: File) => void;
  onSaveUrl: (url: string) => void;
  onRemove: () => void;
}

export function ProfileAvatarCard({ namaLengkap, fotoProfil, saving, onUploadFile, onSaveUrl, onRemove }: ProfileAvatarCardProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [urlInput, setUrlInput] = useState(fotoProfil?.startsWith('http') ? fotoProfil : '');

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onUploadFile(file);
    e.target.value = '';
  }

  function handleSubmitUrl(e: FormEvent) {
    e.preventDefault();
    if (urlInput.trim()) onSaveUrl(urlInput.trim());
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Foto Profil</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <UserAvatar src={fotoProfil} nama={namaLengkap} className="h-20 w-20 text-xl ring-4 ring-background" />

        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFileChange} />
            <Button type="button" size="sm" disabled={saving} onClick={() => fileRef.current?.click()}>
              <Camera className="h-4 w-4" />
              Unggah Foto
            </Button>
            {fotoProfil && (
              <Button type="button" variant="outline" size="sm" disabled={saving} onClick={onRemove}>
                <Trash2 className="h-4 w-4" />
                Hapus Foto
              </Button>
            )}
          </div>

          <form onSubmit={handleSubmitUrl} className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Link2 className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Atau tempel URL foto profil (https://...)"
                className="pl-8 text-xs"
              />
            </div>
            <Button type="submit" variant="secondary" size="sm" disabled={saving || !urlInput.trim()}>
              Simpan URL
            </Button>
          </form>
          <p className="text-[11px] text-muted-foreground">Foto yang diunggah otomatis dikompresi ke 160×160px agar ringan & aman untuk database.</p>
        </div>
      </CardContent>
    </Card>
  );
}
