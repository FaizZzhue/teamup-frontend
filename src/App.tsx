import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { AuthProvider } from '@/contexts/AuthProvider';
import { ThemeProvider } from '@/contexts/ThemeProvider';
import { useTheme } from '@/hooks/useTheme';
import { AdminPage } from '@/pages/dashboard/AdminPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { KecocokanPage } from '@/pages/dashboard/KecocokanPage';
import { KompetisiDetailPage } from '@/pages/dashboard/KompetisiDetailPage';
import { KompetisiPage } from '@/pages/dashboard/KompetisiPage';
import { LandingPage } from '@/pages/home/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { NotifikasiPage } from '@/pages/dashboard/NotifikasiPage';
import { PesanPage } from '@/pages/dashboard/PesanPage';
import { ProfilPage } from '@/pages/dashboard/ProfilPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { RekrutmenDetailPage } from '@/pages/dashboard/RekrutmenDetailPage';
import { RekrutmenPage } from '@/pages/dashboard/RekrutmenPage';
import { TalentaPage } from '@/pages/dashboard/TalentaPage';
import { TimDetailPage } from '@/pages/dashboard/TimDetailPage';
import { TimPage } from '@/pages/dashboard/TimPage';

function ThemedToaster() {
  const { theme } = useTheme();
  return <Toaster theme={theme} position="bottom-right" richColors closeButton />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <AuthProvider>
            <ThemedToaster />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="kompetisi" element={<KompetisiPage />} />
                <Route path="kompetisi/:id" element={<KompetisiDetailPage />} />
                <Route path="rekrutmen" element={<RekrutmenPage />} />
                <Route path="rekrutmen/:id" element={<RekrutmenDetailPage />} />
                <Route path="talenta" element={<TalentaPage />} />
                <Route path="kecocokan" element={<KecocokanPage />} />
                <Route path="tim" element={<TimPage />} />
                <Route path="tim/:id" element={<TimDetailPage />} />
                <Route path="pesan" element={<PesanPage />} />
                <Route path="notifikasi" element={<NotifikasiPage />} />
                <Route path="profil" element={<ProfilPage />} />
                <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminPage /></ProtectedRoute>} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
