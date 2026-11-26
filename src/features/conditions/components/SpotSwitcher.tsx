import { Check, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSession } from '../../../app/session';
import { buttonStyles } from '../../../shared/ui/Button';
import { cn } from '../../../shared/lib/utils';
import type { Spot } from '../../../shared/types';
import { useSpots } from '../../spots/hooks';

interface SpotOptionProps {
  spot: Spot;
  selected: boolean;
  onSelect: (spot: Spot) => void;
}

function SpotOption({ spot, selected, onSelect }: SpotOptionProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(spot)}
      aria-pressed={selected}
      className={cn(
        'flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition',
        selected
          ? 'border-accent-500/60 bg-surface-800 shadow-lg shadow-accent-600/10'
          : 'border-surface-700/70 bg-surface-850/80 hover:border-surface-600 hover:bg-surface-800/60',
      )}
    >
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-ink-100">{spot.name}</span>
        <span className="block truncate text-xs text-ink-400">{spot.water_body}</span>
      </span>
      {selected && <Check size={16} className="shrink-0 text-accent-400" aria-label="Selecionado" />}
    </button>
  );
}

/** Grade para trocar o local ativo entre os spots salvos. */
export function SpotSwitcher() {
  const { spot: active, setSpot } = useSession();
  const { data: spots = [], isLoading } = useSpots();

  return (
    <section aria-labelledby="spot-switcher-title">
      <h2 id="spot-switcher-title" className="mb-3 text-xs font-semibold tracking-wider text-accent-300 uppercase">
        Mudar localização
      </h2>

      {isLoading ? (
        <p className="text-sm text-ink-400">Carregando locais...</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {spots.map((spot) => (
            <SpotOption
              key={spot.id}
              spot={spot}
              selected={spot.id === active?.id}
              onSelect={setSpot}
            />
          ))}
          <Link
            to="/mapa"
            className={buttonStyles(
              'dashed',
              'min-h-[60px] w-full rounded-xl px-4 py-3',
            )}
          >
            <MapPin size={16} />
            Ver todos no mapa
          </Link>
        </div>
      )}
    </section>
  );
}
