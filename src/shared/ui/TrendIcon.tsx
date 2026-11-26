import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';
import type { Trend } from '../types';

const TREND_LABEL: Record<Trend, string> = {
  subindo: 'Subindo',
  estável: 'Estável',
  descendo: 'Descendo',
};

const TREND_ICON = {
  subindo: ArrowUp,
  estável: ArrowRight,
  descendo: ArrowDown,
} as const;

const TREND_COLOR: Record<Trend, string> = {
  subindo: 'text-teal-400',
  estável: 'text-accent-400',
  descendo: 'text-rose-400',
};

/** Seta indicando a tendência (subindo, estável ou descendo). */
export function TrendIcon({ trend, size = 14 }: { trend: Trend; size?: number }) {
  const Icon = TREND_ICON[trend];
  return <Icon size={size} className={TREND_COLOR[trend]} aria-hidden />;
}

export function trendLabel(trend: Trend): string {
  return TREND_LABEL[trend];
}
