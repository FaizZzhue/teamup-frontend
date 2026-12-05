export function CategoryArtwork({ variant }: { variant: number }) {
  const v = variant % 4;

  if (v === 0) {
    return (
      <svg viewBox="0 0 120 84" className="h-20 w-full" aria-hidden="true">
        <path d="M22 44 C36 22, 74 22, 92 44 C74 66, 36 66, 22 44 Z" fill="#d4f56b" />
        <circle cx="57" cy="44" r="10" fill="#18191c" />
        <circle cx="54" cy="41" r="2.5" fill="#ffffff" />
        <circle cx="94" cy="24" r="6" fill="#d8b4fe" />
        <circle cx="94" cy="24" r="2.5" fill="#18191c" />
        <circle cx="24" cy="64" r="6" fill="#f4cb46" />
        <circle cx="94" cy="64" r="5" fill="#18191c" />
      </svg>
    );
  }

  if (v === 1) {
    return (
      <svg viewBox="0 0 120 84" className="h-20 w-full" aria-hidden="true">
        <rect x="20" y="26" width="38" height="20" rx="10" transform="rotate(-32 39 36)" fill="#f4cb46" />
        <circle cx="78" cy="46" r="21" fill="#d4f56b" />
        <path d="M62 34 C72 28, 86 44, 94 56" stroke="#18191c" strokeWidth="1.8" fill="none" />
        <circle cx="64" cy="48" r="10" stroke="#18191c" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
        <circle cx="24" cy="30" r="3" fill="#18191c" />
        <circle cx="54" cy="20" r="4" fill="#d8b4fe" />
      </svg>
    );
  }

  if (v === 2) {
    return (
      <svg viewBox="0 0 120 84" className="h-20 w-full" aria-hidden="true">
        <polygon points="24,14 48,14 36,38" fill="#d4f56b" />
        <circle cx="38" cy="52" r="18" fill="#f4cb46" />
        <rect x="52" y="34" width="44" height="30" rx="7" fill="#c4b5fd" />
        <rect x="60" y="42" width="28" height="14" rx="4" fill="#f4cb46" />
        <line x1="28" y1="52" x2="48" y2="52" stroke="#18191c" strokeWidth="1.5" />
        <circle cx="64" cy="24" r="3.5" fill="#18191c" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 84" className="h-20 w-full" aria-hidden="true">
      <path d="M22 26 A18 18 0 1 1 22 62 Z" fill="#d4f56b" />
      <polygon points="56,16 74,50 38,50" fill="#f4cb46" />
      <rect x="66" y="44" width="24" height="24" rx="6" fill="#c4b5fd" />
      <circle cx="88" cy="26" r="7" fill="#f4cb46" />
      <circle cx="56" cy="36" r="2.5" fill="#18191c" />
      <circle cx="78" cy="56" r="3" fill="#18191c" />
    </svg>
  );
}
