import { DOT_MATRIX_COORDS } from '@/constants/home/landing';
import { cn } from '@/lib/utils';

interface DotMatrixMarkProps {
  className?: string;
  size?: number;
}

export function DotMatrixMark({ className, size = 24 }: DotMatrixMarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={cn('shrink-0 fill-current', className)} aria-hidden="true">
      {DOT_MATRIX_COORDS.map(([cx, cy, r], idx) => (
        <circle key={idx} cx={cx} cy={cy} r={r} />
      ))}
    </svg>
  );
}
