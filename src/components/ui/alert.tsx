import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import * as React from 'react';
import { ALERT_STYLES } from '@/constants/dashboard/status-badges';
import { cn } from '@/lib/utils';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof ALERT_STYLES;
}

export function Alert({ className, variant = 'default', children, ...props }: AlertProps) {
  const Icon = variant === 'destructive' ? AlertTriangle : variant === 'success' ? CheckCircle2 : Info;

  return (
    <div role="alert" className={cn('flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm', ALERT_STYLES[variant], className)} {...props}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
