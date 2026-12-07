import { EmptyState, ErrorState, LoadingState } from '@/components/feedback/StateBlock';
import { ChatSidebar } from '@/features/pesan/ChatSidebar';
import { ChatWindow } from '@/features/pesan/ChatWindow';
import { useAuth } from '@/hooks/useAuth';
import { usePesanPage } from '@/hooks/dashboard/usePesanPage';

export function PesanPage() {
  const { pengguna } = useAuth();
  const pesan = usePesanPage();

  if (!pengguna) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
      <div className="grid lg:grid-cols-12">
        <ChatSidebar
          loading={pesan.listQuery.loading}
          targetTim={pesan.listQuery.data.targetTim}
          targetUser={pesan.listQuery.data.targetUser}
          targetAktifId={pesan.targetParam}
          onPilih={pesan.pilihTarget}
        />

        <div className="lg:col-span-8">
          {!pesan.targetParam ? (
            <div className="flex h-[580px] items-center justify-center p-6">
              <EmptyState title="Pilih percakapan" description="Pilih tim atau kontak di sisi kiri." />
            </div>
          ) : pesan.chatQuery.loading ? (
            <div className="p-6"><LoadingState label="Memuat pesan..." /></div>
          ) : pesan.chatQuery.error ? (
            <div className="p-6"><ErrorState message={pesan.chatQuery.error} onRetry={pesan.chatQuery.reload} /></div>
          ) : pesan.percakapanAktif ? (
            <ChatWindow percakapan={pesan.percakapanAktif} idPenggunaAktif={pengguna._id} onRefresh={pesan.chatQuery.reload} onKirim={pesan.handleKirim} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
