import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { ApplicantList } from '@/features/rekrutmen/ApplicantList';
import { ApplyRecruitmentDialog } from '@/features/rekrutmen/ApplyRecruitmentDialog';
import { RecruitmentDetailCard } from '@/features/rekrutmen/RecruitmentDetailCard';
import { useRekrutmenDetail } from '@/hooks/dashboard/useRekrutmenDetail';
import { useAuth } from '@/hooks/useAuth';

export function RekrutmenDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { pengguna } = useAuth();
  const [applyOpen, setApplyOpen] = useState(false);
  const detail = useRekrutmenDetail(id);

  if (detail.loading) return <LoadingState label="Memuat detail rekrutmen..." />;
  if (detail.error || !detail.data) return <ErrorState message={detail.error || 'Rekrutmen tidak ditemukan.'} onRetry={detail.reload} />;

  const rekrutmen = detail.data;
  const idKetua = rekrutmen.ketua && typeof rekrutmen.ketua === 'object' ? rekrutmen.ketua._id : rekrutmen.ketua;
  const adalahKetua = Boolean(pengguna && pengguna._id === idKetua);
  const sudahMelamar = Boolean(pengguna && rekrutmen.pelamar.some((p) => (p.pengguna && typeof p.pengguna === 'object' ? p.pengguna._id : p.pengguna) === pengguna._id));
  const bisaMelamar = Boolean(pengguna && !adalahKetua && rekrutmen.status === 'terbuka' && rekrutmen.peranDibutuhkan.some((r) => r.terisi < r.kuota));

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link to="/rekrutmen"><ArrowLeft className="h-4 w-4" />Kembali ke Bursa Rekrutmen</Link>
      </Button>

      {detail.notice && <Alert variant="success">{detail.notice}</Alert>}

      <RecruitmentDetailCard rekrutmen={rekrutmen} bisaMelamar={bisaMelamar} sudahMelamar={sudahMelamar} onBukaLamar={() => setApplyOpen(true)} />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Daftar Pelamar ({rekrutmen.pelamar.length})</h2>
        <ApplicantList pelamar={rekrutmen.pelamar} adalahKetua={adalahKetua} sedangProsesId={detail.prosesId} onProses={(idPelamar, status) => void detail.handleProsesPelamar(idPelamar, status)} />
      </section>

      <ApplyRecruitmentDialog open={applyOpen} onOpenChange={setApplyOpen} peranTersedia={rekrutmen.peranDibutuhkan} onSubmit={detail.handleLamar} />
    </div>
  );
}
