import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { CompetitionDetailCard } from '@/features/kompetisi/CompetitionDetailCard';
import { CompetitionFormDialog } from '@/features/kompetisi/CompetitionFormDialog';
import { useKompetisiDetail } from '@/hooks/dashboard/useKompetisiDetail';
import { RecruitmentCard } from '@/features/rekrutmen/RecruitmentCard';
import { useAuth } from '@/hooks/useAuth';

export function KompetisiDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { pengguna } = useAuth();
  const [editOpen, setEditOpen] = useState(false);
  const detail = useKompetisiDetail(id);

  if (detail.loading) return <LoadingState label="Memuat detail kompetisi..." />;
  if (detail.error || !detail.data.kompetisi) {
    return <ErrorState message={detail.error || 'Kompetisi tidak ditemukan.'} onRetry={detail.reload} />;
  }

  const { kompetisi, rekrutmenTerkait } = detail.data;

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link to="/kompetisi"><ArrowLeft className="h-4 w-4" />Kembali ke Katalog Kompetisi</Link>
      </Button>

      {detail.notice && <Alert variant="success">{detail.notice}</Alert>}

      <CompetitionDetailCard
        kompetisi={kompetisi}
        bisaSimpan={Boolean(pengguna)}
        adalahAdmin={pengguna?.peran === 'admin'}
        onToggleSimpan={() => void detail.handleToggleSimpan()}
        onEdit={() => setEditOpen(true)}
        onDelete={() => void detail.handleHapus()}
      />

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Tim yang Sedang Merekrut ({rekrutmenTerkait.length})</h2>
          {pengguna && (
            <Button asChild size="sm">
              <Link to={`/rekrutmen?buat=1&kompetisi=${kompetisi._id}`}>Buat Rekrutmen untuk Lomba Ini</Link>
            </Button>
          )}
        </div>
        {rekrutmenTerkait.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border bg-card p-6 text-center text-sm text-muted-foreground">
            Belum ada lowongan tim untuk kompetisi ini.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {rekrutmenTerkait.map((item) => <RecruitmentCard key={item._id} rekrutmen={item} />)}
          </div>
        )}
      </section>

      <CompetitionFormDialog open={editOpen} onOpenChange={setEditOpen} initialData={kompetisi} onSubmit={detail.handleUbah} />
    </div>
  );
}
