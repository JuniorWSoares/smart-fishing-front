import type { ReactNode } from 'react';

export function Spinner() {
  return (
    <div className="flex justify-center py-16" role="status" aria-label="Carregando">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-surface-700 border-t-accent-400" />
    </div>
  );
}

export function ErrorBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
      {children}
    </div>
  );
}
