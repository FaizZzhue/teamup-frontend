import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { AuthProvider } from '@/contexts/AuthProvider';
import { ThemeProvider } from '@/contexts/ThemeProvider';
import { useTheme } from '@/hooks/useTheme';
import { AdminPage } from '@/pages/AdminPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { KecocokanPage } from '@/pages/KecocokanPage';
import { KompetisiDetailPage } from '@/pages/KompetisiDetailPage';
import { KompetisiPage } from '@/pages/KompetisiPage';
import { LoginPage } from '@/pages/LoginPage';
import { NotifikasiPage } from '@/pages/NotifikasiPage';
import { PesanPage } from '@/pages/PesanPage';
import { ProfilPage } from '@/pages/ProfilPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { RekrutmenDetailPage } from '@/pages/RekrutmenDetailPage';
import { RekrutmenPage } from '@/pages/RekrutmenPage';
import { TalentaPage } from '@/pages/TalentaPage';
import { TimDetailPage } from '@/pages/TimDetailPage';
import { TimPage } from '@/pages/TimPage';

function ThemedToaster() {
  const { theme } = useTheme();
  return <Toaster theme={theme} position="bottom-right" richColors closeButton />;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <ThemedToaster />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="kompetisi" element={<KompetisiPage />} />
              <Route path="kompetisi/:id" element={<KompetisiDetailPage />} />
              <Route path="rekrutmen" element={<RekrutmenPage />} />
              <Route path="rekrutmen/:id" element={<RekrutmenDetailPage />} />

              <Route path="talenta" element={<ProtectedRoute><TalentaPage /></ProtectedRoute>} />
              <Route path="kecocokan" element={<ProtectedRoute><KecocokanPage /></ProtectedRoute>} />
              <Route path="tim" element={<ProtectedRoute><TimPage /></ProtectedRoute>} />
              <Route path="tim/:id" element={<ProtectedRoute><TimDetailPage /></ProtectedRoute>} />
              <Route path="pesan" element={<ProtectedRoute><PesanPage /></ProtectedRoute>} />
              <Route path="notifikasi" element={<ProtectedRoute><NotifikasiPage /></ProtectedRoute>} />
              <Route path="profil" element={<ProtectedRoute><ProfilPage /></ProtectedRoute>} />
              <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminPage /></ProtectedRoute>} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
