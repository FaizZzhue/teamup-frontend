import { Plus } from 'lucide-react';
import { useState } from 'react';
import { PaginationBar } from '@/components/feedback/PaginationBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { CompetitionCard } from '@/features/kompetisi/CompetitionCard';
import { CompetitionFilterBar } from '@/features/kompetisi/CompetitionFilterBar';
import { CompetitionFormDialog } from '@/features/kompetisi/CompetitionFormDialog';
import { useKompetisiList } from '@/hooks/dashboard/useKompetisiList';
import { useAuth } from '@/hooks/useAuth';

export function KompetisiPage() {
  const { pengguna } = useAuth();
  const [dialogOpen, setDialogOpen] = useState(false);
  const comp = useKompetisiList();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-extrabold tracking-tight">Kompetisi</h1>
        {pengguna?.peran === 'admin' && (
          <Button size="sm" onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4" />
            Tambah
          </Button>
        )}
      </div>

      <CompetitionFilterBar
        cariInput={comp.cariInput}
        kategori={comp.filter.kategori}
        status={comp.filter.status}
        onCariChange={comp.setCariInput}
        onKategoriChange={(kategori) => comp.setFilter((f) => ({ ...f, kategori, halaman: 1 }))}
        onStatusChange={(status) => comp.setFilter((f) => ({ ...f, status, halaman: 1 }))}
        onReset={comp.handleReset}
        onSubmit={comp.handleCari}
      />

      {comp.notice && <Alert variant="success">{comp.notice}</Alert>}

      {comp.loading ? (
        <LoadingState label="Memuat daftar kompetisi..." />
      ) : comp.error ? (
        <ErrorState message={comp.error} onRetry={comp.reload} />
      ) : comp.data.daftar.length === 0 ? (
        <EmptyState title="Kompetisi tidak ditemukan" description="Coba ubah kata kunci pencarian atau pilih kategori lain." />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {comp.data.daftar.map((item) => (
              <CompetitionCard key={item._id} kompetisi={item} bisaSimpan={Boolean(pengguna)} sedangToggleSimpan={comp.togglingId === item._id} onToggleSimpan={comp.handleToggleSimpan} />
            ))}
          </div>
          <PaginationBar halaman={comp.filter.halaman} totalHalaman={comp.data.totalHalaman} onChange={(halaman) => comp.setFilter((f) => ({ ...f, halaman }))} />
        </>
      )}

      <CompetitionFormDialog open={dialogOpen} onOpenChange={setDialogOpen} onSubmit={comp.handleBuatKompetisi} />
    </div>
  );
}
