import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'dashed' | 'danger';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-accent-600 text-white hover:bg-accent-500 shadow-lg shadow-accent-600/20',
  secondary:
    'bg-surface-800 text-ink-100 ring-1 ring-surface-700 hover:bg-surface-700 hover:ring-accent-500/40',
  ghost: 'text-ink-300 hover:bg-surface-800 hover:text-ink-100',
  dashed:
    'border border-dashed border-accent-500/50 text-accent-300 hover:bg-accent-500/10 hover:border-accent-400',
  danger: 'text-rose-300 ring-1 ring-rose-500/30 hover:bg-rose-500/10',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

/** Classes de botão, reutilizáveis também por links (<Link>) com aparência de botão. */
export function buttonStyles(variant: Variant = 'primary', className?: string): string {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50',
    VARIANTS[variant],
    className,
  );
}

export function Button({ variant = 'primary', className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles(variant, className)} {...props} />;
}
