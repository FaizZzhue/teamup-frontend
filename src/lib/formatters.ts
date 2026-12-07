export function formatTanggal(isoString?: string | null): string {
  if (!isoString) return '-';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

export function formatWaktuSingkat(isoString?: string | null): string {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(date);
}

export function hitungSisaHari(isoString?: string | null): string {
  if (!isoString) return '-';
  const target = new Date(isoString).getTime();
  if (Number.isNaN(target)) return '-';
  const diffDays = Math.ceil((target - Date.now()) / 86400000);
  if (diffDays < 0) return 'Sudah ditutup';
  if (diffDays === 0) return 'Hari ini';
  return `${diffDays} hari lagi`;
}

export function ambilInisial(nama?: string): string {
  if (!nama) return 'TU';
  const bagian = nama.trim().split(/\s+/).filter(Boolean);
  if (bagian.length === 0) return 'TU';
  if (bagian.length === 1) return bagian[0].slice(0, 2).toUpperCase();
  return `${bagian[0][0]}${bagian[bagian.length - 1][0]}`.toUpperCase();
}
