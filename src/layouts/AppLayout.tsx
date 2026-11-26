import { Waves } from 'lucide-react';
import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../shared/lib/utils';
import { NAV_ITEMS, type NavItem } from './navigation';

function SidebarLink({ item }: { item: NavItem }) {
  const { to, label, icon: Icon } = item;
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
          isActive
            ? 'bg-surface-800 text-ink-100 shadow-inner shadow-black/30'
            : 'text-ink-300 hover:bg-surface-800/60 hover:text-ink-100',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon size={18} className={isActive ? 'text-accent-400' : undefined} />
          {label}
        </>
      )}
    </NavLink>
  );
}

function BottomLink({ item }: { item: NavItem }) {
  const { to, label, icon: Icon } = item;
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        cn(
          'flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors',
          isActive ? 'text-accent-400' : 'text-ink-400 hover:text-ink-200',
        )
      }
    >
      <Icon size={20} />
      {label}
    </NavLink>
  );
}

/** Casca do app: sidebar fixa no desktop e barra inferior no celular. */
export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full">
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-surface-700/60 bg-surface-900/80 p-5 backdrop-blur md:flex">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 text-white shadow-lg shadow-accent-600/30">
            <Waves size={20} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-ink-100">Smart Fishing</span>
        </div>

        <nav aria-label="Principal" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <SidebarLink key={item.to} item={item} />
          ))}
        </nav>
      </aside>

      <main className="w-full min-w-0 flex-1 px-4 pt-6 pb-28 sm:px-6 md:px-10 md:pt-10 md:pb-12">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </main>

      <nav
        aria-label="Principal"
        className="fixed inset-x-0 bottom-0 z-[1000] border-t border-surface-700/60 bg-surface-900/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <BottomLink item={item} />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
