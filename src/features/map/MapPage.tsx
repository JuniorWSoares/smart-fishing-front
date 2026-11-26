import { LocateFixed } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSession } from '../../app/session';
import { Button } from '../../shared/ui/Button';
import { PageHeader } from '../../shared/ui/PageHeader';
import type { Spot } from '../../shared/types';
import { useSpots, useStations, useCreateSpot } from '../spots/hooks';
import { DraftSpotForm } from './DraftSpotForm';
import { MapSearch } from './MapSearch';
import { SpotMap, type MapTarget } from './SpotMap';

const SPOT_ZOOM = 10;
const POINT_ZOOM = 12;

interface Point {
  lat: number;
  lng: number;
}

export function MapPage() {
  const navigate = useNavigate();
  const { spot: activeSpot, setSpot } = useSession();
  const { data: spots = [] } = useSpots();
  const { data: stations = [] } = useStations();
  const createSpot = useCreateSpot();

  const [draft, setDraft] = useState<Point | null>(null);
  const [target, setTarget] = useState<MapTarget | null>(() =>
    activeSpot ? { lat: activeSpot.lat, lng: activeSpot.lng, zoom: SPOT_ZOOM } : null,
  );

  const focusSpot = (spot: Spot) => {
    setSpot(spot);
    setDraft(null);
    setTarget({ lat: spot.lat, lng: spot.lng, zoom: SPOT_ZOOM });
  };

  const focusPoint = (lat: number, lng: number) => {
    setTarget({ lat, lng, zoom: POINT_ZOOM });
  };

  const handleSave = (name: string) => {
    if (!draft) return;
    createSpot.mutate(
      { name, lat: draft.lat, lng: draft.lng },
      {
        onSuccess: (saved) => {
          setSpot(saved);
          navigate('/');
        },
      },
    );
  };

  const handleLocate = () => {
    if (activeSpot) focusSpot(activeSpot);
  };

  return (
    <>
      <PageHeader
        title={activeSpot?.name ?? 'Escolha seu local'}
        subtitle={
          activeSpot
            ? `${activeSpot.state} · ${activeSpot.water_body}`
            : 'Clique no mapa para marcar um ponto de pesca.'
        }
        action={
          <Button
            variant="secondary"
            className="px-3"
            onClick={handleLocate}
            disabled={!activeSpot}
            aria-label="Centralizar no local ativo"
          >
            <LocateFixed size={18} />
          </Button>
        }
      />

      <div className="flex flex-col gap-4">
        <MapSearch
          spots={spots}
          onSelectSpot={focusSpot}
          onSelectCoordinates={focusPoint}
        />

        <SpotMap
          spots={spots}
          stations={stations}
          activeSpotId={activeSpot?.id}
          draft={draft}
          target={target}
          onSelectSpot={focusSpot}
          onPickPoint={(lat, lng) => setDraft({ lat, lng })}
        />

        {draft && (
          <DraftSpotForm
            lat={draft.lat}
            lng={draft.lng}
            isSaving={createSpot.isPending}
            isError={createSpot.isError}
            onSave={handleSave}
            onCancel={() => setDraft(null)}
          />
        )}
      </div>
    </>
  );
}
