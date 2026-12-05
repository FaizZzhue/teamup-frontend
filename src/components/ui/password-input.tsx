import { Eye, EyeOff } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/lib/utils';

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  showStrength?: boolean;
}

function hitungKekuatan(value: string): { skor: number; label: string; warna: string } {
  if (!value) return { skor: 0, label: '', warna: 'bg-muted' };
  let skor = 0;
  if (value.length >= 8) skor += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) skor += 1;
  if (/\d/.test(value)) skor += 1;
  if (/[^A-Za-z0-9]/.test(value)) skor += 1;
  if (skor <= 1) return { skor: 1, label: 'Lemah', warna: 'bg-red-500' };
  if (skor === 2) return { skor: 2, label: 'Cukup', warna: 'bg-amber-500' };
  if (skor === 3) return { skor: 3, label: 'Baik', warna: 'bg-orange-500' };
  return { skor: 4, label: 'Kuat', warna: 'bg-emerald-500' };
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(({ className, showStrength = false, value, ...props }, ref) => {
  const [terlihat, setTerlihat] = React.useState(false);
  const strValue = typeof value === 'string' ? value : '';
  const kekuatan = showStrength ? hitungKekuatan(strValue) : null;

  return (
    <div className="space-y-1.5">
      <div className="relative">
        <input
          type={terlihat ? 'text' : 'password'}
          value={value}
          ref={ref}
          className={cn(
            'flex h-10 w-full rounded-lg border border-input bg-card pl-3 pr-10 py-1 text-sm text-foreground shadow-xs transition-all placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50',
            className,
          )}
          {...props}
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setTerlihat((prev) => !prev)}
          aria-label={terlihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
          title={terlihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          {terlihat ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {kekuatan && strValue.length > 0 && (
        <div className="space-y-1">
          <div className="grid grid-cols-4 gap-1">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className={cn('h-1 rounded-full transition-colors', step <= kekuatan.skor ? kekuatan.warna : 'bg-muted')} />
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground">
            Kekuatan sandi: <span className="font-medium text-foreground">{kekuatan.label}</span>
          </p>
        </div>
      )}
    </div>
  );
});
PasswordInput.displayName = 'PasswordInput';
