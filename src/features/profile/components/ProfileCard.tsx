import { LogOut, Trophy, User as UserIcon } from 'lucide-react';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { Badge } from '../../../shared/ui/Badge';
import { formatNumber } from '../../../shared/lib/utils';
import type { ProfileStats, User } from '../../../shared/types';

interface StatProps {
  label: string;
  value: string;
}

function Stat({ label, value }: StatProps) {
  return (
    <div className="text-center sm:text-right">
      <p className="text-xl font-bold text-accent-300">{value}</p>
      <p className="text-[11px] tracking-wide text-ink-400">{label}</p>
    </div>
  );
}

interface ProfileCardProps {
  user: User;
  stats: ProfileStats | undefined;
  onLogout: () => void;
}

/** Dados da conta do usuário com estatísticas e botão de saída. */
export function ProfileCard({ user, stats, onLogout }: ProfileCardProps) {
  return (
    <Card className="flex flex-col gap-6 p-5 sm:p-6 lg:flex-row lg:items-center">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-surface-800 text-accent-300 ring-1 ring-accent-500/40">
          <UserIcon size={28} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-ink-100">{user.name}</p>
          <p className="truncate text-sm text-ink-300">{user.email}</p>
          <Badge className="mt-2 bg-amber-400/10 text-amber-300 ring-amber-400/30">
            <Trophy size={12} />
            {user.badge}
          </Badge>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-4 border-t border-surface-700/70 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
        <Stat label="Consultas" value={stats ? formatNumber(stats.queries) : '—'} />
        <Stat label="Favoritos" value={stats ? formatNumber(stats.favorites) : '—'} />
        <Stat label="Membro desde" value={String(user.member_since)} />
      </div>

      <Button variant="danger" onClick={onLogout} className="w-full lg:w-auto">
        <LogOut size={16} />
        Sair
      </Button>
    </Card>
  );
}
