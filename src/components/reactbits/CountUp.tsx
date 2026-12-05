import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CountUpProps {
  to: number;
  suffix?: string;
  className?: string;
}

export function CountUp({ to, suffix = '', className }: CountUpProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`);

  useEffect(() => {
    const controls = animate(count, to, { duration: 0.65, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [count, to]);

  return <motion.span className={cn('tabular-nums', className)}>{rounded}</motion.span>;
}
