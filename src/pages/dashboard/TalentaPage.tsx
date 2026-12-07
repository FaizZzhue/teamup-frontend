import { PaginationBar } from '@/components/feedback/PaginationBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Alert } from '@/components/ui/alert';
import { InviteTalentDialog } from '@/features/talenta/InviteTalentDialog';
import { TalentCard } from '@/features/talenta/TalentCard';
import { TalentFilterBar } from '@/features/talenta/TalentFilterBar';
import { useTalentaList } from '@/hooks/dashboard/useTalentaList';
import { useAuth } from '@/hooks/useAuth';

export function TalentaPage() {
  const { pengguna } = useAuth();
  const talenta = useTalentaList(pengguna?._id);

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-extrabold tracking-tight">Talenta</h1>

      <TalentFilterBar
        cariInput={talenta.cariInput}
        keahlianInput={talenta.keahlianInput}
        universitasInput={talenta.universitasInput}
        skorMinimalInput={talenta.skorMinimalInput}
        hanyaTersedia={talenta.filter.hanyaTersedia}
        onCariChange={talenta.setCariInput}
        onKeahlianChange={talenta.setKeahlianInput}
        onUniversitasChange={talenta.setUniversitasInput}
        onSkorMinimalChange={talenta.setSkorMinimalInput}
        onHanyaTersediaChange={(hanyaTersedia) => talenta.setFilter((f) => ({ ...f, hanyaTersedia, halaman: 1 }))}
        onReset={talenta.handleReset}
        onSubmit={talenta.handleFilter}
      />

      {talenta.notice && <Alert variant="success">{talenta.notice}</Alert>}

      {talenta.loading ? (
        <LoadingState label="Menghitung kecocokan talenta..." />
      ) : talenta.error ? (
        <ErrorState message={talenta.error} onRetry={talenta.reload} />
      ) : talenta.data.daftar.length === 0 ? (
        <EmptyState title="Tidak ada kandidat yang cocok" description="Longgarkan kriteria keahlian atau skor minimal." />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {talenta.data.daftar.map((item) => (
              <TalentCard
                key={item._id}
                kandidat={item}
                sedangDukung={talenta.dukungId === item._id}
                onDukung={(k) => void talenta.handleDukung(k)}
                onUndang={(k) => {
                  talenta.setSelectedKandidat(k);
                  talenta.setInviteOpen(true);
                }}
              />
            ))}
          </div>
          <PaginationBar halaman={talenta.filter.halaman} totalHalaman={talenta.data.totalHalaman} onChange={(halaman) => talenta.setFilter((f) => ({ ...f, halaman }))} />
        </>
      )}

      <InviteTalentDialog
        open={talenta.inviteOpen}
        onOpenChange={talenta.setInviteOpen}
        kandidat={talenta.selectedKandidat}
        timSayaSebagaiKetua={talenta.timKetua}
        rekrutmenSaya={talenta.rekrutmenKetua}
        onSubmit={talenta.handleKirimUndangan}
      />
    </div>
  );
}
