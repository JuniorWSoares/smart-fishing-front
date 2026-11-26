import { useNavigate } from 'react-router-dom';
import { useSession } from '../../app/session';
import { PageHeader, SectionLabel } from '../../shared/ui/PageHeader';
import type { Spot } from '../../shared/types';
import { useSpots } from '../spots/hooks';
import { FavoriteSpots } from './components/FavoriteSpots';
import { ProfileCard } from './components/ProfileCard';
import { useProfileStats } from './hooks';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout, setSpot } = useSession();
  const { data: spots = [] } = useSpots();
  const { data: stats } = useProfileStats();

  if (!user) return null; // a rota já exige login

  const favorites = spots.filter((spot) => spot.is_favorite);

  const handleSelectFavorite = (spot: Spot) => {
    setSpot(spot);
    navigate('/');
  };

  const handleLogout = () => {
    logout();
    navigate('/auth', { replace: true });
  };

  return (
    <>
      <PageHeader title="Perfil" subtitle="Sua conta e seus pontos de pesca" />

      <div className="flex flex-col gap-8">
        <ProfileCard user={user} stats={stats} onLogout={handleLogout} />

        <section>
          <SectionLabel>Spots favoritos</SectionLabel>
          <FavoriteSpots spots={favorites} onSelect={handleSelectFavorite} />
        </section>
      </div>
    </>
  );
}
