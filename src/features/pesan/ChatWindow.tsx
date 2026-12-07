import { RefreshCw, Send } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChatMessageBubble } from '@/features/pesan/ChatMessageBubble';
import { useChatWindow } from '@/hooks/dashboard/useChatWindow';
import { ambilInisial } from '@/lib/formatters';
import type { RiwayatPercakapan } from '@/types/dashboard/komunikasi';

interface ChatWindowProps {
  percakapan: RiwayatPercakapan;
  idPenggunaAktif: string;
  onRefresh: () => void;
  onKirim: (isi: string) => Promise<void>;
}

export function ChatWindow({ percakapan, idPenggunaAktif, onRefresh, onKirim }: ChatWindowProps) {
  const chat = useChatWindow(onKirim);
  const bottomRef = useRef<HTMLDivElement>(null);
  const namaTarget = percakapan.jenisObrolan === 'tim' ? percakapan.target.nama : percakapan.target.namaLengkap;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [percakapan.pesan.length, namaTarget]);

  return (
    <div className="flex h-[580px] flex-col">
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-xs font-bold text-brand-ink">
            {ambilInisial(namaTarget)}
          </div>
          <div>
            <p className="font-display text-sm font-bold">{namaTarget ?? 'Percakapan'}</p>
            <p className="text-xs text-muted-foreground">
              {percakapan.jenisObrolan === 'tim' ? 'Grup Tim' : percakapan.target.universitas ?? 'Pribadi'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={percakapan.jenisObrolan === 'tim' ? 'secondary' : 'outline'}>
            {percakapan.jenisObrolan === 'tim' ? 'Tim' : 'DM'}
          </Badge>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onRefresh} title="Muat ulang" aria-label="Muat ulang">
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-5">
        {percakapan.pesan.length === 0 ? (
          <p className="py-20 text-center text-xs text-muted-foreground">Belum ada pesan.</p>
        ) : (
          percakapan.pesan.map((msg) => (
            <ChatMessageBubble key={msg._id} msg={msg} jenisObrolan={percakapan.jenisObrolan} idPenggunaAktif={idPenggunaAktif} />
          ))
        )}
        <div ref={bottomRef} />
      </div>

      <div className="space-y-2 border-t border-border p-3.5">
        {chat.error && <Alert variant="destructive">{chat.error}</Alert>}
        <form onSubmit={(e) => void chat.handleSubmit(e)} className="flex gap-2">
          <Input placeholder="Tulis pesan..." value={chat.isi} disabled={chat.sending} onChange={(e) => chat.setIsi(e.target.value)} aria-label="Tulis pesan" />
          <Button type="submit" disabled={chat.sending || !chat.isi.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
