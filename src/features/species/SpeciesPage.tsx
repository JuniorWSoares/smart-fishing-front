import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useSession } from '../../app/session';
import { buttonStyles } from '../../shared/ui/Button';
import { ErrorBox, Spinner } from '../../shared/ui/feedback';
import { PageHeader, SectionLabel } from '../../shared/ui/PageHeader';
import { SpeciesCard } from './components/SpeciesCard';
import { useSpeciesScores } from './hooks';

export function SpeciesPage() {
  const { spot } = useSession();
  const { data, isLoading, isError } = useSpeciesScores(spot?.id);

  if (!spot) return null; // a rota já redireciona quando não há local

  return (
    <>
      <PageHeader
        title="Espécies"
        subtitle={
          <span className="flex items-center gap-2">
            <MapPin size={14} className="shrink-0 text-accent-400" />
            {spot.water_body} · {spot.name}
            <span className="text-ink-400">— peixes deste ponto de pesca</span>
          </span>
        }
        action={
          <Link to="/mapa" className={buttonStyles('secondary')}>
            <MapPin size={16} />
            Mudar localização
          </Link>
        }
      />

      <SectionLabel>Mais ativas agora em {spot.name}</SectionLabel>

      {isLoading && <Spinner />}
      {isError && <ErrorBox>Não foi possível carregar as espécies agora.</ErrorBox>}

      {data && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((species) => (
            <SpeciesCard key={species.id} species={species} spotName={spot.name} />
          ))}
        </div>
      )}
    </>
  );
}
