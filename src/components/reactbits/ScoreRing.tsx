import { cn } from '@/lib/utils';

interface ScoreRingProps {
  value: number;
  size?: number;
  strokeColor?: string;
  className?: string;
}

export function ScoreRing({ value, size = 44, strokeColor, className }: ScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const stroke = 4;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className={cn('relative inline-flex shrink-0 items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} className="fill-none stroke-muted" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke={strokeColor}
          className={cn('fill-none transition-all duration-500', !strokeColor && 'stroke-primary')}
        />
      </svg>
      <span className="absolute text-[11px] font-bold tabular-nums text-foreground">{clamped}%</span>
    </div>
  );
}
