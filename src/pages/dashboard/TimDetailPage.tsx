import { ArrowLeft, MessageSquare } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Button } from '@/components/ui/button';
import { TeamRosterCard } from '@/features/tim/TeamRosterCard';
import { TeamTaskBoard } from '@/features/tim/TeamTaskBoard';
import { useTimDetail } from '@/hooks/dashboard/useTimDetail';

export function TimDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: tim, loading, error, reload, handleTambahTugas, handleUbahStatusTugas } = useTimDetail(id);

  if (loading) return <LoadingState label="Memuat ruang kerja tim..." />;
  if (error || !tim) return <ErrorState message={error || 'Tim tidak ditemukan.'} onRetry={reload} />;

  const anggotaAktif = tim.anggota.filter((a) => a.status === 'aktif');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link to="/tim"><ArrowLeft className="h-4 w-4" />Kembali ke Daftar Tim</Link>
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link to={`/pesan?target=${tim._id}&tipe=tim`}><MessageSquare className="h-4 w-4" />Buka Obrolan Grup Tim</Link>
        </Button>
      </div>

      <TeamRosterCard tim={tim} anggotaAktif={anggotaAktif} />

      <TeamTaskBoard
        tugas={tim.tugas}
        anggotaAktif={anggotaAktif}
        onTambahTugas={handleTambahTugas}
        onUbahStatusTugas={handleUbahStatusTugas}
      />
    </div>
  );
}
