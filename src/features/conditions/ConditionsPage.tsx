import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useSession } from '../../app/session';
import { ErrorBox, Spinner } from '../../shared/ui/feedback';
import { buttonStyles } from '../../shared/ui/Button';
import { PageHeader, SectionLabel } from '../../shared/ui/PageHeader';
import { Card } from '../../shared/ui/Card';
import { RiverCard } from './components/RiverCard';
import { MoonCard } from './components/MoonCard';
import { ScoreHero } from './components/ScoreHero';
import { SpotSwitcher } from './components/SpotSwitcher';
import { WeatherTiles } from './components/WeatherTiles';
import { useConditions } from './hooks';

export function ConditionsPage() {
  const { spot } = useSession();
  const { data, isLoading, isError } = useConditions(spot?.id);

  if (!spot) return null; // a rota já redireciona quando não há local

  return (
    <>
      <PageHeader
        title={spot.name}
        subtitle={`${spot.state} · ${spot.water_body}`}
        action={
          <Link to="/mapa" className={buttonStyles('secondary')}>
            <MapPin size={16} />
            Mudar localização
          </Link>
        }
      />

      {isLoading && <Spinner />}
      {isError && <ErrorBox>Não foi possível carregar as condições agora.</ErrorBox>}

      {data && (
        <div className="flex flex-col gap-6">
          <ScoreHero
            score={data.overall_score}
            location={spot.water_body}
            weatherDescription={data.weather.description}
            trend={data.weather.pressure_trend}
          />

          <WeatherTiles weather={data.weather} />

          <MoonCard moon={data.moon} />

          {data.river ? (
            <section>
              <SectionLabel>Rio</SectionLabel>
              <RiverCard river={data.river} />
            </section>
          ) : (
            <Card className="p-5 text-sm text-ink-400">Sem estação hidrológica próxima.</Card>
          )}

          <SpotSwitcher />
        </div>
      )}
    </>
  );
}
