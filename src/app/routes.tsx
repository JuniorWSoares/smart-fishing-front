import { lazy, Suspense, type ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { Spinner } from '../shared/ui/feedback';
import { useSession } from './session';

// Cada tela é carregada sob demanda; o mapa (Leaflet) só baixa quando necessário.
const AuthPage = lazy(() =>
  import('../features/auth/AuthPage').then((m) => ({ default: m.AuthPage })),
);
const ConditionsPage = lazy(() =>
  import('../features/conditions/ConditionsPage').then((m) => ({ default: m.ConditionsPage })),
);
const SpeciesPage = lazy(() =>
  import('../features/species/SpeciesPage').then((m) => ({ default: m.SpeciesPage })),
);
const MapPage = lazy(() => import('../features/map/MapPage').then((m) => ({ default: m.MapPage })));
const ProfilePage = lazy(() =>
  import('../features/profile/ProfilePage').then((m) => ({ default: m.ProfilePage })),
);

/** Sem usuário logado, redireciona para Login/Cadastro. */
function RequireUser({ children }: { children: ReactNode }) {
  const { user } = useSession();
  const location = useLocation();
  if (!user) return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
  return <>{children}</>;
}

/**
 * Fluxo: sem local salvo → (sem login) Login/Cadastro → Mapa → Condições.
 */
function RequireSpot({ children }: { children: ReactNode }) {
  const { user, spot } = useSession();
  const location = useLocation();
  if (spot) return <>{children}</>;
  if (!user) return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
  return <Navigate to="/mapa" replace />;
}

export function AppRoutes() {
  return (
    <AppLayout>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route
            path="/"
            element={
              <RequireSpot>
                <ConditionsPage />
              </RequireSpot>
            }
          />
          <Route
            path="/especies"
            element={
              <RequireSpot>
                <SpeciesPage />
              </RequireSpot>
            }
          />
          <Route
            path="/mapa"
            element={
              <RequireUser>
                <MapPage />
              </RequireUser>
            }
          />
          <Route
            path="/perfil"
            element={
              <RequireUser>
                <ProfilePage />
              </RequireUser>
            }
          />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AppLayout>
  );
}
