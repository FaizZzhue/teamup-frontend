import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { LoadingState } from '@/components/feedback/StateBlock';
import { DotMatrixMark } from '@/components/reactbits/DotMatrixMark';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { AuthShowcasePanel } from '@/features/auth/AuthShowcasePanel';
import { LoginForm } from '@/features/auth/LoginForm';
import { useAuth } from '@/hooks/useAuth';
import type { PayloadMasuk } from '@/types/auth';

export function LoginPage() {
  const { pengguna, memuatSesi, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from || '/dashboard';

  if (memuatSesi) return <div className="mx-auto max-w-md p-8"><LoadingState label="Memverifikasi sesi..." /></div>;
  if (pengguna) return <Navigate to={redirectTo} replace />;

  async function handleLogin(payload: PayloadMasuk) {
    await login(payload);
    navigate(redirectTo, { replace: true });
  }

  return (
    <div className="min-h-screen bg-canvas p-3 lg:p-5">
      <div className="mx-auto grid min-h-[calc(100vh-2.5rem)] max-w-[1280px] gap-5 lg:grid-cols-2">
        <AuthShowcasePanel />

        <div className="relative flex flex-col items-center justify-center rounded-[28px] border border-border bg-card px-6 py-10 shadow-sm">
          <div className="absolute right-5 top-5">
            <ThemeToggle />
          </div>

          <Link to="/" className="mb-6 flex items-center gap-2 lg:hidden">
            <DotMatrixMark size={20} className="text-brand-ink" />
            <span className="font-display text-lg font-extrabold tracking-tight">TEAMUP</span>
          </Link>

          <LoginForm onSubmit={handleLogin} />
        </div>
      </div>
    </div>
  );
}
