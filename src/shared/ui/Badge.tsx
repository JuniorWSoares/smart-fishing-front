import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

/** Pílula pequena para rótulos (status, tags, classificações). */
export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset',
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Tag neutra (ex.: iscas). */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-surface-700/70 px-2 py-1 text-[11px] font-medium text-ink-200">
      {children}
    </span>
  );
}
