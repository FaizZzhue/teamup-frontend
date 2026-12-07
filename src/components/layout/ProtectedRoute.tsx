import { Navigate, useLocation } from 'react-router-dom';
import { LoadingState } from '@/components/feedback/StateBlock';
import { useAuth } from '@/hooks/useAuth';
import type { PeranPengguna } from '@/types/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: PeranPengguna[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { pengguna, memuatSesi } = useAuth();
  const location = useLocation();

  if (memuatSesi) {
    return (
      <div className="mx-auto max-w-md p-8">
        <LoadingState label="Memverifikasi sesi pengguna..." />
      </div>
    );
  }

  if (!pengguna) {
    return <Navigate to="/login" state={{ from: `${location.pathname}${location.search}` }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(pengguna.peran)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
