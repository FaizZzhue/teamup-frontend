import { Button } from '@/components/ui/button';

interface PaginationBarProps {
  halaman: number;
  totalHalaman: number;
  onChange: (halamanBaru: number) => void;
}

export function PaginationBar({ halaman, totalHalaman, onChange }: PaginationBarProps) {
  if (totalHalaman <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 pt-2">
      <Button variant="outline" size="sm" disabled={halaman <= 1} onClick={() => onChange(halaman - 1)}>
        Sebelumnya
      </Button>
      <span className="text-xs text-muted-foreground">
        Halaman {halaman} dari {totalHalaman}
      </span>
      <Button variant="outline" size="sm" disabled={halaman >= totalHalaman} onClick={() => onChange(halaman + 1)}>
        Berikutnya
      </Button>
    </div>
  );
}
