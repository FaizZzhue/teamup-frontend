import { Link } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Button } from '@/components/ui/button';
import { TeamCard } from '@/features/tim/TeamCard';
import { useTimList } from '@/hooks/dashboard/useTimList';
import { useAuth } from '@/hooks/useAuth';

export function TimPage() {
  const { pengguna } = useAuth();
  const { data: daftarTim, loading, error, reload } = useTimList();

  if (loading) return <LoadingState label="Memuat daftar tim Anda..." />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-extrabold tracking-tight">Tim Saya</h1>
        <Button asChild size="sm"><Link to="/rekrutmen?buat=1">Buat Tim</Link></Button>
      </div>

      {daftarTim.length === 0 ? (
        <EmptyState
          title="Anda belum tergabung dalam tim"
          description="Buat postingan rekrutmen untuk membentuk tim baru atau lamar ke tim yang tersedia."
          action={<Button asChild size="sm"><Link to="/rekrutmen">Jelajahi Rekrutmen</Link></Button>}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarTim.map((tim) => <TeamCard key={tim._id} tim={tim} idPenggunaAktif={pengguna?._id} />)}
        </div>
      )}
    </div>
  );
}
