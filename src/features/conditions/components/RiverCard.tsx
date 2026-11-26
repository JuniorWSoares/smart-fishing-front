import { Waves } from 'lucide-react';
import { Card } from '../../../shared/ui/Card';
import { StatTile } from '../../../shared/ui/StatTile';
import { TrendIcon, trendLabel } from '../../../shared/ui/TrendIcon';
import { formatNumber } from '../../../shared/lib/utils';
import type { River } from '../../../shared/types';

/** Dados da estação hidrológica ANA mais próxima do local. */
export function RiverCard({ river }: { river: River }) {
  return (
    <Card className="flex flex-col gap-5 p-5">
      <div className="flex items-start gap-3">
        <Waves size={20} className="mt-0.5 shrink-0 text-accent-400" />
        <div className="min-w-0">
          <p className="font-semibold text-ink-100">{river.station_name}</p>
          <p className="text-sm text-accent-300">
            {river.water_body} · {river.city}
          </p>
          <p className="text-xs text-ink-400">Estação ANA #{river.station_code}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <StatTile label="Nível" value={formatNumber(river.level_cm)} unit="cm" />
        <StatTile label="Vazão" value={formatNumber(river.flow_m3s)} unit="m³/s" />
        <StatTile
          label="Tendência"
          value={
            <span className="flex items-center gap-2 text-lg">
              <TrendIcon trend={river.trend} size={16} />
              {trendLabel(river.trend)}
            </span>
          }
        />
      </div>
    </Card>
  );
}
