import { cn } from '@/lib/utils';
import type { LandingArenaSlide } from '@/types/home/landing';

interface ArenaThumbnailPickerProps {
  slides: readonly LandingArenaSlide[];
  activeIdx: number;
  onSelect: (index: number) => void;
}

export function ArenaThumbnailPicker({ slides, activeIdx, onSelect }: ArenaThumbnailPickerProps) {
  return (
    <div className="flex items-end gap-3">
      {slides.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(idx)}
          className={cn(
            'relative h-16 w-28 overflow-hidden rounded-xl border transition-all cursor-pointer sm:h-20 sm:w-36',
            idx === activeIdx ? 'border-primary ring-2 ring-primary/60' : 'border-white/25 opacity-70 hover:opacity-100',
          )}
          aria-label={`Pilih ${item.label}`}
        >
          <img src={item.image} alt={item.label} className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-black/35" />
          <span className="absolute bottom-1.5 left-2 text-[10px] font-bold tracking-wider uppercase text-white">{item.label.split(' ')[1]}</span>
        </button>
      ))}
    </div>
  );
}
