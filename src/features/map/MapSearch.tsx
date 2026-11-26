import { Search } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import type { Spot } from '../../shared/types';
import { cn } from '../../shared/lib/utils';

interface MapSearchProps {
  spots: Spot[];
  onSelectSpot: (spot: Spot) => void;
  onSelectCoordinates: (lat: number, lng: number) => void;
}

/** Remove acentos e caixa para comparar textos ("Guaíba" casa com "guaiba"). */
function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** Aceita coordenadas no formato "lat, lng". */
function parseCoordinates(query: string): { lat: number; lng: number } | null {
  const match = query.match(/^\s*(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)\s*$/);
  if (!match) return null;
  const lat = Number(match[1]);
  const lng = Number(match[2]);
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null;
}

/** Busca por cidade, rio ou coordenadas, com lista de resultados. */
export function MapSearch({ spots, onSelectSpot, onSelectCoordinates }: MapSearchProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const term = normalize(query);
    if (!term) return [];
    return spots.filter((spot) =>
      normalize(`${spot.name} ${spot.water_body} ${spot.state}`).includes(term),
    );
  }, [query, spots]);

  const coordinates = parseCoordinates(query);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (coordinates) {
      onSelectCoordinates(coordinates.lat, coordinates.lng);
    } else if (results[0]) {
      onSelectSpot(results[0]);
    }
  };

  const showResults = query.trim().length > 0;

  return (
    <form onSubmit={handleSubmit} className="relative" role="search">
      <label className="sr-only" htmlFor="map-search">
        Buscar cidade, rio ou coordenadas
      </label>
      <Search size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-400" />
      <input
        id="map-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Buscar cidade, rio ou coordenadas"
        autoComplete="off"
        className="w-full rounded-xl border border-surface-700 bg-surface-850/80 py-3 pr-4 pl-11 text-sm text-ink-100 placeholder:text-ink-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/25 focus:outline-none"
      />

      {showResults && (
        <ul className="absolute top-full right-0 left-0 z-[600] mt-2 max-h-72 overflow-auto rounded-xl border border-surface-700 bg-surface-900 p-1 shadow-2xl shadow-black/50">
          {coordinates && (
            <li>
              <button
                type="submit"
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-ink-100 hover:bg-surface-800"
              >
                Ir para {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
              </button>
            </li>
          )}
          {results.map((spot, index) => (
            <li key={spot.id}>
              <button
                type="button"
                onClick={() => onSelectSpot(spot)}
                className={cn(
                  'flex w-full flex-col rounded-lg px-3 py-2.5 text-left hover:bg-surface-800',
                  index === 0 && 'bg-surface-800/60',
                )}
              >
                <span className="text-sm font-medium text-ink-100">{spot.name}</span>
                <span className="text-xs text-ink-400">
                  {spot.water_body} · {spot.state}
                </span>
              </button>
            </li>
          ))}
          {!coordinates && results.length === 0 && (
            <li className="px-3 py-2.5 text-sm text-ink-400">Nenhum resultado encontrado.</li>
          )}
        </ul>
      )}
    </form>
  );
}
