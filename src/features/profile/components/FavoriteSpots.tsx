import { ChevronRight, MapPin } from 'lucide-react';
import type { Spot } from '../../../shared/types';

interface FavoriteSpotsProps {
  spots: Spot[];
  onSelect: (spot: Spot) => void;
}

/** Lista de pontos favoritos; cada item leva para as condições daquele local. */
export function FavoriteSpots({ spots, onSelect }: FavoriteSpotsProps) {
  if (spots.length === 0) {
    return <p className="text-sm text-ink-400">Você ainda não tem pontos favoritos.</p>;
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {spots.map((spot) => (
        <li key={spot.id}>
          <button
            type="button"
            onClick={() => onSelect(spot)}
            className="group flex w-full items-center gap-3 rounded-2xl border border-surface-700/70 bg-surface-850/80 p-4 text-left transition hover:border-accent-500/50 hover:bg-surface-800/60"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-800 text-accent-400">
              <MapPin size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold text-ink-100">{spot.water_body}</span>
              <span className="block truncate text-sm text-accent-300">{spot.name}</span>
            </span>
            <ChevronRight size={18} className="shrink-0 text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-ink-200" />
          </button>
        </li>
      ))}
    </ul>
  );
}
