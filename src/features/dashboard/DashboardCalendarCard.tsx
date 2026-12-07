import { Calendar, ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HARI_SINGKAT } from '@/constants/dashboard/navigation';
import { formatTanggal } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import type { Kompetisi } from '@/types/dashboard/kompetisi';

function buatMinggu(offsetMinggu: number): Date[] {
  const now = new Date();
  const day = now.getDay();
  const diffToMon = (day === 0 ? -6 : 1) - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMon + offsetMinggu * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export function DashboardCalendarCard({ kompetisi }: { kompetisi: Kompetisi[] }) {
  const [weekOffset, setWeekOffset] = useState(0);
  const days = buatMinggu(weekOffset);
  const todayStr = new Date().toDateString();
  const [selectedDay, setSelectedDay] = useState<string>(todayStr);

  const bulanTahun = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(days[3]);
  const jadwal = kompetisi.slice(0, 2);

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-sm font-extrabold capitalize">{bulanTahun}</h2>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setWeekOffset((w) => w - 1)} aria-label="Minggu sebelumnya" className="flex h-6 w-6 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted cursor-pointer">
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => setWeekOffset((w) => w + 1)} aria-label="Minggu berikutnya" className="flex h-6 w-6 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted cursor-pointer">
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {days.map((d, idx) => {
          const isSelected = d.toDateString() === selectedDay;
          return (
            <button
              key={d.toISOString()}
              type="button"
              onClick={() => setSelectedDay(d.toDateString())}
              className="flex flex-col items-center gap-1.5 py-1 cursor-pointer"
            >
              <span className="text-[10px] font-medium text-muted-foreground">{HARI_SINGKAT[idx]}</span>
              <span
                className={cn(
                  'flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors',
                  isSelected ? 'bg-yellow-brand text-zinc-900 shadow-xs' : 'text-foreground hover:bg-muted',
                )}
              >
                {d.getDate()}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-3">
        {jadwal.map((item) => (
          <div key={item._id} className="space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-semibold tabular-nums text-muted-foreground">
              <span>{formatTanggal(item.batasPendaftaran)}</span>
              <span className="flex-1 border-b border-dotted border-border" />
            </div>
            <Link to={`/kompetisi/${item._id}`} className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted/60">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                <Trophy className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-foreground">{item.nama}</p>
                <p className="truncate text-[10px] text-muted-foreground">
                  {item.penyelenggara} · {item.kategori}
                </p>
              </div>
              <Calendar className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
