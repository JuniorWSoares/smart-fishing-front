import { useMutation } from '@tanstack/react-query';
import { LogIn, UserPlus, Waves } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSession } from '../../app/session';
import { Button } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { ErrorBox } from '../../shared/ui/feedback';
import { cn } from '../../shared/lib/utils';
import { login, register } from './api';

type Mode = 'login' | 'register';

const INPUT_CLASS =
  'rounded-xl border border-surface-700 bg-surface-900 px-4 py-2.5 text-ink-100 placeholder:text-ink-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/25 focus:outline-none';

const MODE_LABEL: Record<Mode, string> = {
  login: 'Entrar',
  register: 'Criar conta',
};

export function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser, spot } = useSession();

  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isRegister = mode === 'register';
  const destination =
    (location.state as { from?: string } | null)?.from ?? (spot ? '/' : '/mapa');

  const auth = useMutation({
    mutationFn: () =>
      isRegister ? register(name.trim(), email.trim(), password) : login(email.trim(), password),
    onSuccess: (user) => {
      setUser(user);
      navigate(destination, { replace: true });
    },
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    auth.mutate();
  };

  return (
    <div className="flex min-h-[75dvh] items-center justify-center">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 text-white shadow-lg shadow-accent-600/30">
            <Waves size={26} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-bold text-ink-100">Smart Fishing</h1>
          <p className="text-sm text-ink-300">Saiba quando os peixes estão ativos no seu local.</p>
        </div>

        <Card className="p-6 md:p-8">
          <div role="tablist" className="mb-6 grid grid-cols-2 rounded-xl bg-surface-900 p-1">
            {(Object.keys(MODE_LABEL) as Mode[]).map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={mode === option}
                onClick={() => setMode(option)}
                className={cn(
                  'rounded-lg py-2 text-sm font-medium transition',
                  mode === option ? 'bg-surface-700 text-ink-100 shadow' : 'text-ink-400 hover:text-ink-200',
                )}
              >
                {MODE_LABEL[option]}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isRegister && (
              <label className="flex flex-col gap-2 text-sm text-ink-300">
                Nome
                <input
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Seu nome"
                  autoComplete="name"
                  className={INPUT_CLASS}
                />
              </label>
            )}

            <label className="flex flex-col gap-2 text-sm text-ink-300">
              E-mail
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="voce@email.com"
                autoComplete="email"
                className={INPUT_CLASS}
              />
            </label>

            <label className="flex flex-col gap-2 text-sm text-ink-300">
              Senha
              <input
                required
                type="password"
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                className={INPUT_CLASS}
              />
            </label>

            <Button type="submit" disabled={auth.isPending} className="mt-2 w-full">
              {isRegister ? <UserPlus size={16} /> : <LogIn size={16} />}
              {auth.isPending ? 'Aguarde...' : MODE_LABEL[mode]}
            </Button>

            {auth.isError && (
              <ErrorBox>Não foi possível autenticar. Verifique os dados e tente novamente.</ErrorBox>
            )}
          </form>
        </Card>
      </div>
    </div>
  );
}
