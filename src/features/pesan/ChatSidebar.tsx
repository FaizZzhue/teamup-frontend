import { MessageSquare, Search, Users } from 'lucide-react';
import { useState } from 'react';
import { LoadingState } from '@/components/feedback/StateBlock';
import { Input } from '@/components/ui/input';
import { ambilInisial } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import type { TargetObrolan } from '@/types/dashboard/komunikasi';

interface ChatSidebarProps {
  loading: boolean;
  targetTim: TargetObrolan[];
  targetUser: TargetObrolan[];
  targetAktifId: string | null;
  onPilih: (item: TargetObrolan) => void;
}

export function ChatSidebar({ loading, targetTim, targetUser, targetAktifId, onPilih }: ChatSidebarProps) {
  const [cari, setCari] = useState('');
  const q = cari.trim().toLowerCase();
  const timList = q ? targetTim.filter((i) => i.label.toLowerCase().includes(q)) : targetTim;
  const userList = q ? targetUser.filter((i) => i.label.toLowerCase().includes(q) || i.sublabel.toLowerCase().includes(q)) : targetUser;

  return (
    <aside className="flex flex-col border-b border-border lg:col-span-4 lg:border-b-0 lg:border-r">
      <div className="border-b border-border p-3.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input className="h-9 pl-8 text-xs" placeholder="Cari tim atau kontak..." value={cari} onChange={(e) => setCari(e.target.value)} />
        </div>
      </div>

      <div className="max-h-[520px] flex-1 space-y-4 overflow-y-auto p-3">
        {loading ? (
          <LoadingState label="Memuat kontak..." />
        ) : (
          <>
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Users className="h-3 w-3 text-brand-ink" />
                Tim ({timList.length})
              </p>
              {timList.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onPilih(item)}
                  className={cn('flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition-colors cursor-pointer', targetAktifId === item.id ? 'bg-secondary font-semibold text-secondary-foreground' : 'hover:bg-muted')}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-[11px] font-bold text-brand-ink">
                    {ambilInisial(item.label)}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <p className="flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <MessageSquare className="h-3 w-3 text-brand-ink" />
                Langsung ({userList.length})
              </p>
              {userList.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onPilih(item)}
                  className={cn('flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition-colors cursor-pointer', targetAktifId === item.id ? 'bg-secondary font-semibold text-secondary-foreground' : 'hover:bg-muted')}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-semibold text-foreground">
                    {ambilInisial(item.label)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm">{item.label}</p>
                    <p className="truncate text-[11px] text-muted-foreground">{item.sublabel}</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
