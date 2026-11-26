import { Cloud, Fish, MapPin, User, type LucideIcon } from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { to: '/', label: 'Condições', icon: Cloud },
  { to: '/especies', label: 'Espécies', icon: Fish },
  { to: '/mapa', label: 'Mapa', icon: MapPin },
  { to: '/perfil', label: 'Perfil', icon: User },
];
