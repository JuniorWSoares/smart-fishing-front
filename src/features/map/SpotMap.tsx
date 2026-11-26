import { useEffect } from 'react';
import { MapContainer, Marker, TileLayer, Tooltip, useMap, useMapEvents } from 'react-leaflet';
import type { HydroStation, Spot } from '../../shared/types';
import { draftIcon, spotIcon, stationIcon } from './map-icons';

export interface MapTarget {
  lat: number;
  lng: number;
  zoom: number;
}

const BRAZIL_CENTER: [number, number] = [-14.235, -51.925];

/** Move o mapa para o alvo sempre que ele mudar (busca, seleção, localização). */
function MapController({ target }: { target: MapTarget | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], target.zoom, { duration: 0.8 });
  }, [map, target]);
  return null;
}

function ClickHandler({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click: (event) => onPick(event.latlng.lat, event.latlng.lng),
  });
  return null;
}

function Legend() {
  return (
    <div className="pointer-events-none absolute bottom-3 left-3 z-[500] flex items-center gap-4 rounded-lg bg-surface-900/85 px-3 py-2 text-xs text-ink-200 ring-1 ring-surface-700 backdrop-blur">
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-accent-400" /> Pesca
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Estação ANA
      </span>
    </div>
  );
}

interface SpotMapProps {
  spots: Spot[];
  stations: HydroStation[];
  activeSpotId: number | undefined;
  draft: { lat: number; lng: number } | null;
  target: MapTarget | null;
  onSelectSpot: (spot: Spot) => void;
  onPickPoint: (lat: number, lng: number) => void;
}

/** Mapa OpenStreetMap com pontos de pesca, estações ANA e marcador de rascunho. */
export function SpotMap({
  spots,
  stations,
  activeSpotId,
  draft,
  target,
  onSelectSpot,
  onPickPoint,
}: SpotMapProps) {
  return (
    <div className="leaflet-dark relative h-[60vh] min-h-[360px] overflow-hidden rounded-2xl border border-surface-700/70 shadow-xl shadow-black/30 md:h-[65vh]">
      <MapContainer center={BRAZIL_CENTER} zoom={4} scrollWheelZoom className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController target={target} />
        <ClickHandler onPick={onPickPoint} />

        {stations.map((station) => (
          <Marker key={`station-${station.id}`} position={[station.lat, station.lng]} icon={stationIcon}>
            <Tooltip direction="top" offset={[0, -12]}>
              {station.name}
            </Tooltip>
          </Marker>
        ))}

        {spots.map((spot) => {
          const active = spot.id === activeSpotId;
          return (
            <Marker
              key={`spot-${spot.id}`}
              position={[spot.lat, spot.lng]}
              icon={spotIcon(active)}
              eventHandlers={{ click: () => onSelectSpot(spot) }}
              zIndexOffset={active ? 500 : 0}
            >
              <Tooltip direction="top" offset={[0, -18]} permanent={active}>
                {spot.name}
              </Tooltip>
            </Marker>
          );
        })}

        {draft && <Marker position={[draft.lat, draft.lng]} icon={draftIcon} />}
      </MapContainer>

      <Legend />
    </div>
  );
}
