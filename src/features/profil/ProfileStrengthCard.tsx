import { ScoreRing } from '@/components/reactbits/ScoreRing';
import { Card, CardContent } from '@/components/ui/card';

interface ProfileStrengthCardProps {
  kekuatan: number;
  fieldBelumLengkap?: string[];
}

export function ProfileStrengthCard({ kekuatan, fieldBelumLengkap }: ProfileStrengthCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div className="space-y-1">
          <p className="font-display text-base font-bold">Kelengkapan Profil</p>
          {fieldBelumLengkap && fieldBelumLengkap.length > 0 ? (
            <p className="text-xs text-muted-foreground">Belum lengkap: {fieldBelumLengkap.join(', ')}</p>
          ) : (
            <p className="text-xs text-emerald-600 dark:text-emerald-400">Semua data profil sudah lengkap.</p>
          )}
        </div>
        <ScoreRing value={kekuatan} size={52} />
      </CardContent>
    </Card>
  );
}
