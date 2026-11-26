import { Gauge, Thermometer, Wind } from 'lucide-react';
import { StatTile } from '../../../shared/ui/StatTile';
import { formatNumber } from '../../../shared/lib/utils';
import type { Weather } from '../../../shared/types';

/** Três métricas principais do clima: temperatura, pressão e vento. */
export function WeatherTiles({ weather }: { weather: Weather }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      <StatTile
        icon={<Thermometer size={18} />}
        label="Temperatura"
        value={formatNumber(weather.temperature_c)}
        unit="°C"
      />
      <StatTile
        icon={<Gauge size={18} />}
        label="Pressão"
        value={formatNumber(weather.pressure_hpa)}
        unit="hPa"
      />
      <StatTile
        icon={<Wind size={18} />}
        label="Vento"
        value={formatNumber(weather.wind_speed_ms, 1)}
        unit="m/s"
      />
    </div>
  );
}
