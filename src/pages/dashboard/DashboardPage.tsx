import { ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { DashboardAssignmentsSection } from '@/features/dashboard/DashboardAssignmentsSection';
import { DashboardCalendarCard } from '@/features/dashboard/DashboardCalendarCard';
import { DashboardHeroRow } from '@/features/dashboard/DashboardHeroRow';
import { DashboardProgressRow } from '@/features/dashboard/DashboardProgressRow';
import { DashboardRightPanels } from '@/features/dashboard/DashboardRightPanels';
import { DashboardTodoSection } from '@/features/dashboard/DashboardTodoSection';
import { useAuth } from '@/hooks/useAuth';
import { useDashboardData } from '@/hooks/dashboard/useDashboardData';

export function DashboardPage() {
  const { pengguna } = useAuth();
  const { data, loading, error, reload } = useDashboardData(pengguna?._id);

  if (loading) return <LoadingState label="Memuat dashboard..." />;
  if (error || !data) return <ErrorState message={error || 'Gagal memuat dashboard.'} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <DashboardHeroRow pengguna={pengguna} kompetisi={data.kompetisi} />

      <div className="grid items-start gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-8">
          <DashboardProgressRow pengguna={pengguna} data={data} />
          <DashboardTodoSection tim={data.tim} rekrutmen={data.rekrutmen} />
          <DashboardAssignmentsSection rekrutmen={data.rekrutmen} kompetisi={data.kompetisi} />
        </div>

        <div className="space-y-4 xl:col-span-4">
          <DashboardCalendarCard kompetisi={data.kompetisi} />
          <DashboardRightPanels notifikasi={data.notifikasiTerbaru} undangan={data.undanganTerbaru} onReload={reload} />
        </div>
      </div>
    </div>
  );
}
