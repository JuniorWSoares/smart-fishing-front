import { divIcon } from 'leaflet';
import { Fish, Radio } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';

/* Ícones de marcador feitos com ícones Lucide, renderizados como HTML estático para o Leaflet. */

export const spotIcon = (active: boolean) =>
  divIcon({
    className: 'sf-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    html: renderToStaticMarkup(
      <span
        className={
          active
            ? 'flex h-9 w-9 items-center justify-center rounded-full bg-accent-500 text-white ring-4 ring-accent-500/30 shadow-lg shadow-accent-600/40'
            : 'flex h-9 w-9 items-center justify-center rounded-full bg-surface-800 text-accent-300 ring-2 ring-accent-500/50 shadow-md shadow-black/40'
        }
      >
        <Fish size={16} />
      </span>,
    ),
  });

export const stationIcon = divIcon({
  className: 'sf-marker',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
  html: renderToStaticMarkup(
    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-surface-950 shadow-md shadow-black/40">
      <Radio size={14} />
    </span>,
  ),
});

export const draftIcon = divIcon({
  className: 'sf-marker',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
  html: renderToStaticMarkup(
    <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-dashed border-accent-300 bg-accent-500/30" />,
  ),
});
