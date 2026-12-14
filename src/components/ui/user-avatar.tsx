import { useState } from 'react';
import { ambilInisial } from '@/lib/formatters';
import { cn } from '@/lib/utils';

interface UserAvatarProps {
  src?: string;
  nama?: string;
  className?: string;
}

export function UserAvatar({ src, nama, className }: UserAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src && src !== failedSrc);

  return (
    <div className={cn('relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted font-display font-bold text-foreground', className)}>
      {showImage ? (
        <img src={src} alt={nama || 'Foto profil'} className="h-full w-full object-cover" onError={() => setFailedSrc(src ?? null)} />
      ) : (
        <span>{ambilInisial(nama)}</span>
      )}
    </div>
  );
}
