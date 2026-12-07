import { EmptyState, ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { Alert } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MatchInviteCard } from '@/features/kecocokan/MatchInviteCard';
import { useKecocokanPage } from '@/hooks/dashboard/useKecocokanPage';

export function KecocokanPage() {
  const { data, loading, error, notice, prosesId, reload, handleRespon } = useKecocokanPage();

  if (loading) return <LoadingState label="Memuat undangan kecocokan..." />;
  if (error || !data) return <ErrorState message={error || 'Gagal memuat undangan.'} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-extrabold tracking-tight">Undangan &amp; Kecocokan</h1>

      {notice && <Alert variant="success">{notice}</Alert>}

      <Tabs defaultValue="masuk">
        <TabsList>
          <TabsTrigger value="masuk">Undangan Masuk ({data.totalMasuk})</TabsTrigger>
          <TabsTrigger value="keluar">Undangan Keluar ({data.totalKeluar})</TabsTrigger>
        </TabsList>

        <TabsContent value="masuk" className="space-y-3">
          {data.masuk.length === 0 ? (
            <EmptyState title="Belum ada undangan masuk" description="Lengkapi profil dan keahlian agar ketua tim dapat menemukan Anda." />
          ) : (
            data.masuk.map((item) => (
              <MatchInviteCard key={item._id} item={item} arah="masuk" sedangProses={prosesId === item._id} onRespon={(id, status, peran) => void handleRespon(id, status, peran)} />
            ))
          )}
        </TabsContent>

        <TabsContent value="keluar" className="space-y-3">
          {data.keluar.length === 0 ? (
            <EmptyState title="Belum ada undangan keluar" description="Kunjungi halaman Temukan Talenta untuk mengundang kandidat ke tim Anda." />
          ) : (
            data.keluar.map((item) => <MatchInviteCard key={item._id} item={item} arah="keluar" />)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
