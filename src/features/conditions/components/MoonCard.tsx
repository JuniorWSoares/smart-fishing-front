import { Moon } from 'lucide-react';
import { Card } from '../../../shared/ui/Card';
import { formatNumber } from '../../../shared/lib/utils';
import type { Moon as MoonInfo } from '../../../shared/types';

/** Fase da lua com a porcentagem visível. */
export function MoonCard({ moon }: { moon: MoonInfo }) {
  const percent = moon.illumination * 100;

  return (
    <Card className="flex items-center gap-4 p-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-400/10 text-amber-300">
        <Moon size={22} fill="currentColor" />
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-ink-100">{moon.phase}</p>
        <p className="text-sm text-ink-300">
          {formatNumber(percent)}% visível · {moon.description}
        </p>
      </div>
    </Card>
  );
}
