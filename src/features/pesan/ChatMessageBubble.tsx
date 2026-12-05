import { Check, CheckCheck } from 'lucide-react';
import { ambilInisial, formatWaktuSingkat } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import type { Pesan } from '@/types/komunikasi';

interface ChatMessageBubbleProps {
  msg: Pesan;
  jenisObrolan: 'pribadi' | 'tim';
  idPenggunaAktif: string;
}

export function ChatMessageBubble({ msg, jenisObrolan, idPenggunaAktif }: ChatMessageBubbleProps) {
  const pengirim = typeof msg.pengirim === 'object' ? msg.pengirim : null;
  const idPengirim = pengirim ? pengirim._id : msg.pengirim;
  const adalahMilikSaya = idPengirim === idPenggunaAktif;
  const jumlahPembacaLain = Array.isArray(msg.dibacaOleh) ? msg.dibacaOleh.filter((id) => id !== idPengirim).length : 0;

  return (
    <div className={cn('flex items-end gap-2', adalahMilikSaya ? 'justify-end' : 'justify-start')}>
      {!adalahMilikSaya && (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-muted-foreground">
          {ambilInisial(pengirim?.namaLengkap)}
        </span>
      )}

      <div className={cn('flex max-w-[78%] flex-col', adalahMilikSaya ? 'items-end' : 'items-start')}>
        {!adalahMilikSaya && pengirim && (
          <span className="mb-1 text-[11px] font-semibold text-muted-foreground">{pengirim.namaLengkap}</span>
        )}
        <div
          className={cn(
            'rounded-2xl px-3.5 py-2.5 text-sm shadow-xs',
            adalahMilikSaya
              ? 'rounded-br-sm bg-obsidian text-white dark:bg-primary dark:text-primary-foreground'
              : 'rounded-bl-sm border border-border bg-muted/70 text-foreground',
          )}
        >
          <p className="whitespace-pre-wrap break-words leading-relaxed">{msg.isi}</p>
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span className="tabular-nums">{formatWaktuSingkat(msg.createdAt)}</span>
          {adalahMilikSaya && jenisObrolan === 'pribadi' && (
            <span className="inline-flex items-center gap-0.5" title={msg.sudahDibaca ? 'Sudah dibaca penerima' : 'Terkirim'}>
              {msg.sudahDibaca ? <><CheckCheck className="h-3.5 w-3.5 text-primary" /><span>Dibaca</span></> : <><Check className="h-3.5 w-3.5" /><span>Terkirim</span></>}
            </span>
          )}
          {jenisObrolan === 'tim' && (
            <span className="inline-flex items-center gap-0.5" title="Jumlah anggota selain pengirim yang telah membaca">
              <CheckCheck className={cn('h-3.5 w-3.5', jumlahPembacaLain > 0 ? 'text-primary' : 'text-muted-foreground')} />
              <span>Dibaca {msg.dibacaOleh.length}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
