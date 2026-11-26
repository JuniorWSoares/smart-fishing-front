import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: ReactNode;
  action?: ReactNode;
}

/** Cabeçalho de página: título, subtítulo e ação opcional à direita. */
export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-ink-100 md:text-3xl">{title}</h1>
        {subtitle && <div className="mt-1 text-sm text-ink-300">{subtitle}</div>}
      </div>
      {action}
    </header>
  );
}

/** Rótulo de seção em caixa-alta, como "RIO" ou "MAIS ATIVAS AGORA". */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3 text-xs font-semibold tracking-wider text-accent-300 uppercase">{children}</h2>
  );
}
