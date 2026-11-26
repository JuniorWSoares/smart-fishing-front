import type { HTMLAttributes } from 'react';
import { cn } from '../lib/utils';

type CardProps = HTMLAttributes<HTMLDivElement>;

/** Superfície padrão do tema: cartão escuro com borda sutil. */
export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-surface-700/70 bg-surface-850/80 shadow-xl shadow-black/20',
        className,
      )}
      {...props}
    />
  );
}
