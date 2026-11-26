import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface StatTileProps {
  icon?: ReactNode;
  label: string;
  value: ReactNode;
  unit?: string;
  className?: string;
}

/** Bloco de métrica: ícone, valor com unidade e rótulo. */
export function StatTile({ icon, label, value, unit, className }: StatTileProps) {
  return (
    <div className={cn('flex flex-col gap-2 rounded-xl bg-surface-900/70 p-4', className)}>
      {icon && <div className="text-accent-400">{icon}</div>}
      <p className="text-2xl font-bold text-ink-100">
        {value}
        {unit && <span className="ml-1 text-sm font-medium text-ink-300">{unit}</span>}
      </p>
      <p className="text-[11px] font-semibold tracking-wider text-ink-400 uppercase">{label}</p>
    </div>
  );
}
