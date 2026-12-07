import { ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Alert } from '@/components/ui/alert';
import { AdminStatsGrid } from '@/features/admin/AdminStatsGrid';
import { AdminUserRoleTable } from '@/features/admin/AdminUserRoleTable';
import { useAdminPanel } from '@/hooks/dashboard/useAdminPanel';
import { useAuth } from '@/hooks/useAuth';

export function AdminPage() {
  const { pengguna: adminAktif } = useAuth();
  const panel = useAdminPanel();

  if (panel.loading) return <LoadingState label="Memuat panel administrasi..." />;
  if (panel.error && !panel.data.statistik) return <ErrorState message={panel.error} onRetry={panel.reload} />;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-extrabold tracking-tight">Panel Admin</h1>

      {panel.notice && <Alert variant="success">{panel.notice}</Alert>}
      {panel.error && <Alert variant="destructive">{panel.error}</Alert>}

      {panel.data.statistik && <AdminStatsGrid statistik={panel.data.statistik} />}
      <AdminUserRoleTable
        users={panel.data.users}
        adminAktifId={adminAktif?._id}
        updatingId={panel.updatingId}
        onUbahPeran={(id, peran) => void panel.handleUbahPeran(id, peran)}
      />
    </div>
  );
}
