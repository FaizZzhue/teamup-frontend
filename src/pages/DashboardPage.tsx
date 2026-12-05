import { Compass, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Button } from '@/components/ui/button';
import { DashboardKpiRow } from '@/features/dashboard/DashboardKpiRow';
import { DashboardOverviewChart } from '@/features/dashboard/DashboardOverviewChart';
import { DashboardTablesRow } from '@/features/dashboard/DashboardTablesRow';
import { DashboardTeamSummary } from '@/features/dashboard/DashboardTeamSummary';
import { useAuth } from '@/hooks/useAuth';
import { useDashboardData } from '@/hooks/useDashboardData';

export function DashboardPage() {
  const { pengguna } = useAuth();
  const { data, loading, error, reload } = useDashboardData(pengguna?._id);

  if (loading) return <LoadingState label="Memuat dashboard..." />;
  if (error || !data) return <ErrorState message={error || 'Gagal memuat dashboard.'} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">
            {pengguna ? `Dashboard · ${pengguna.namaLengkap.split(' ')[0]}` : 'Dashboard TEAMUP'}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {pengguna && (
            <Button asChild size="sm" variant="outline">
              <Link to="/talenta">
                <Compass className="h-3.5 w-3.5 text-primary" />
                Talenta
              </Link>
            </Button>
          )}
          <Button asChild size="sm">
            <Link to={pengguna ? '/rekrutmen?buat=1' : '/rekrutmen'}>
              <Plus className="h-3.5 w-3.5" />
              {pengguna ? 'Rekrutmen' : 'Jelajahi'}
            </Link>
          </Button>
        </div>
      </div>

      <DashboardKpiRow pengguna={pengguna} data={data} />

      <div className="grid gap-4 lg:grid-cols-12">
        <DashboardOverviewChart tim={data.tim} kompetisi={data.kompetisi} sudahMasuk={Boolean(pengguna)} />
        <DashboardTeamSummary pengguna={pengguna} tim={data.tim} />
      </div>

      <DashboardTablesRow kompetisi={data.kompetisi} rekrutmen={data.rekrutmen} />
    </div>
  );
}
