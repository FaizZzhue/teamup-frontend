import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PasswordInput } from '@/components/ui/password-input';
import { useLoginForm } from '@/hooks/auth/useLoginForm';
import type { PayloadMasuk } from '@/types/auth';

export function LoginForm({ onSubmit }: { onSubmit: (payload: PayloadMasuk) => Promise<void> }) {
  const form = useLoginForm(onSubmit);

  return (
    <div className="w-full max-w-sm space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-extrabold tracking-tight">Masuk</h1>
        <p className="text-sm text-muted-foreground">Gunakan akun email kampus Anda.</p>
      </div>

      <form onSubmit={(e) => void form.handleSubmit(e)} className="space-y-4">
        {form.error && <Alert variant="destructive">{form.error}</Alert>}

        <div className="space-y-1.5">
          <Label htmlFor="login-email">Email</Label>
          <Input id="login-email" type="email" required autoComplete="email" placeholder="nama@mhs.mdp.ac.id" value={form.email} onChange={(e) => form.setEmail(e.target.value)} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="login-password">Kata Sandi</Label>
          <PasswordInput id="login-password" required autoComplete="current-password" placeholder="••••••••" value={form.kataSandi} onChange={(e) => form.setKataSandi(e.target.value)} />
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={form.submitting}>
          {form.submitting ? 'Memproses...' : 'Masuk'}
          {!form.submitting && <ArrowRight className="h-4 w-4" />}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Belum punya akun? <Link to="/register" className="font-semibold text-brand-ink hover:underline">Daftar</Link>
        </p>
      </form>
    </div>
  );
}
