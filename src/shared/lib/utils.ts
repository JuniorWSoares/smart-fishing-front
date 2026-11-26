import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Junta classes Tailwind resolvendo conflitos. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export type ActivityTone = 'excellent' | 'good' | 'fair' | 'poor';

export interface Activity {
  label: string;
  tone: ActivityTone;
}

/** Converte o score (0–100) em rótulo e tom visual. */
export function getActivity(score: number): Activity {
  if (score >= 80) return { label: 'Excelente', tone: 'excellent' };
  if (score >= 65) return { label: 'Bom', tone: 'good' };
  if (score >= 45) return { label: 'Regular', tone: 'fair' };
  return { label: 'Ruim', tone: 'poor' };
}

export const TONE_TEXT: Record<ActivityTone, string> = {
  excellent: 'text-accent-400',
  good: 'text-sky-400',
  fair: 'text-amber-400',
  poor: 'text-rose-400',
};

export const TONE_BG: Record<ActivityTone, string> = {
  excellent: 'bg-accent-500',
  good: 'bg-sky-500',
  fair: 'bg-amber-400',
  poor: 'bg-rose-500',
};

export const TONE_BADGE: Record<ActivityTone, string> = {
  excellent: 'bg-accent-500/15 text-accent-300 ring-accent-500/30',
  good: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  fair: 'bg-amber-400/15 text-amber-300 ring-amber-400/30',
  poor: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
};

/** Formata um número com casas decimais no padrão pt-BR. */
export function formatNumber(value: number, digits = 0): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
