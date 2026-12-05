import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { AuthShowcasePanel } from '@/features/auth/AuthShowcasePanel';
import { RegisterForm } from '@/features/auth/RegisterForm';
import { useAuth } from '@/hooks/useAuth';
import type { PayloadDaftar } from '@/types/auth';

export function RegisterPage() {
  const { pengguna, register } = useAuth();
  const navigate = useNavigate();

  if (pengguna) return <Navigate to="/" replace />;

  async function handleRegister(payload: PayloadDaftar) {
    await register(payload);
    navigate('/', { replace: true });
  }

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <AuthShowcasePanel />

      <div className="relative flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
          <ThemeToggle compact />
        </div>

        <Link to="/" className="mb-6 flex items-center gap-2.5 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 font-display text-base font-extrabold text-white shadow-sm">TU</div>
          <div>
            <h1 className="font-display text-lg font-extrabold tracking-tight">TEAMUP</h1>
            <p className="text-xs text-muted-foreground">Campus Talent Matching</p>
          </div>
        </Link>

        <RegisterForm onSubmit={handleRegister} />
      </div>
    </div>
  );
}
