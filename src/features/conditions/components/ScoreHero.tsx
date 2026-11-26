import { Badge } from '../../../shared/ui/Badge';
import { Card } from '../../../shared/ui/Card';
import { TrendIcon, trendLabel } from '../../../shared/ui/TrendIcon';
import { cn, getActivity, TONE_TEXT } from '../../../shared/lib/utils';
import type { Trend } from '../../../shared/types';

const RING_COLOR = {
  excellent: '#818cf8',
  good: '#38bdf8',
  fair: '#fbbf24',
  poor: '#fb7185',
} as const;

interface ScoreRingProps {
  score: number;
  color: string;
}

/** Anel circular de progresso com o percentual no centro. */
function ScoreRing({ score, color }: ScoreRingProps) {
  const size = 120;
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  return (
    <div className="relative h-28 w-28 shrink-0 sm:h-32 sm:w-32">
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full -rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-surface-700)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-extrabold text-ink-100 sm:text-4xl">{Math.round(score)}%</span>
        <span className="text-[10px] font-semibold tracking-wider text-ink-400 uppercase">
          {getActivity(score).label}
        </span>
      </div>
    </div>
  );
}

interface ScoreHeroProps {
  score: number;
  location: string;
  weatherDescription: string;
  trend: Trend;
}

/** Card principal: score de pesca e resumo do momento. */
export function ScoreHero({ score, location, weatherDescription, trend }: ScoreHeroProps) {
  const activity = getActivity(score);

  return (
    <Card className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
      <div className="flex items-center gap-5 sm:gap-6">
        <ScoreRing score={score} color={RING_COLOR[activity.tone]} />
        <div className="min-w-0">
          <p className={cn('text-lg font-semibold sm:text-xl', TONE_TEXT[activity.tone])}>
            {activity.label} para pescar agora
          </p>
          <p className="mt-1 text-sm text-ink-300">Score de pesca · {location}</p>
        </div>
      </div>

      <div className="sm:ml-auto">
        <Badge className="bg-surface-800 text-ink-200 ring-surface-700">
          <TrendIcon trend={trend} />
          {trendLabel(trend)} · {weatherDescription}
        </Badge>
      </div>
    </Card>
  );
}
