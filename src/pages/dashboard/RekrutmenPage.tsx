import { Plus } from 'lucide-react';
import { PaginationBar } from '@/components/feedback/PaginationBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { CreateRecruitmentDialog } from '@/features/rekrutmen/CreateRecruitmentDialog';
import { RecruitmentCard } from '@/features/rekrutmen/RecruitmentCard';
import { RecruitmentFilterBar } from '@/features/rekrutmen/RecruitmentFilterBar';
import { useRekrutmenList } from '@/hooks/dashboard/useRekrutmenList';
import { useAuth } from '@/hooks/useAuth';

export function RekrutmenPage() {
  const { pengguna } = useAuth();
  const rec = useRekrutmenList(Boolean(pengguna));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-extrabold tracking-tight">Rekrutmen</h1>
        {pengguna && (
          <Button size="sm" onClick={() => rec.setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            Buat Rekrutmen
          </Button>
        )}
      </div>

      <RecruitmentFilterBar
        cariInput={rec.cariInput}
        kategori={rec.filter.kategori}
        komitmen={rec.filter.komitmen}
        status={rec.filter.status}
        onCariChange={rec.setCariInput}
        onKategoriChange={(kategori) => rec.setFilter((f) => ({ ...f, kategori, halaman: 1 }))}
        onKomitmenChange={(komitmen) => rec.setFilter((f) => ({ ...f, komitmen, halaman: 1 }))}
        onStatusChange={(status) => rec.setFilter((f) => ({ ...f, status, halaman: 1 }))}
        onReset={rec.handleReset}
        onSubmit={rec.handleCari}
      />

      {rec.notice && <Alert variant="success">{rec.notice}</Alert>}

      {rec.loading ? (
        <LoadingState label="Memuat lowongan rekrutmen..." />
      ) : rec.error ? (
        <ErrorState message={rec.error} onRetry={rec.reload} />
      ) : rec.data.daftar.length === 0 ? (
        <EmptyState title="Belum ada rekrutmen sesuai filter" description="Ubah filter pencarian atau jadilah yang pertama membuka lowongan tim." />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rec.data.daftar.map((item) => <RecruitmentCard key={item._id} rekrutmen={item} />)}
          </div>
          <PaginationBar halaman={rec.filter.halaman} totalHalaman={rec.data.totalHalaman} onChange={(halaman) => rec.setFilter((f) => ({ ...f, halaman }))} />
        </>
      )}

      <CreateRecruitmentDialog
        open={rec.createOpen}
        onOpenChange={rec.setCreateOpen}
        daftarKompetisi={rec.daftarKompetisi}
        defaultKompetisiId={rec.defaultKompetisiId}
        onSubmit={rec.handleBuatRekrutmen}
      />
    </div>
  );
}
