import { api, request, setToken } from '../../shared/api/client';
import { mockUser } from '../../shared/api/mock-data';
import type { User } from '../../shared/types';

/* Contratos com o back-end (smart-fishing-api):
 * - POST /api/token/            -> já existe (SimpleJWT, login por e-mail): { access, refresh }
 * - GET  /api/accounts/me/      -> PENDENTE no back-end: dados do usuário logado
 * - POST /api/accounts/register/ -> PENDENTE no back-end: cria conta e retorna { access, user }
 */

interface RegisterResponse {
  access: string;
  user: User;
}

export function login(email: string, password: string): Promise<User> {
  return request(
    () => {
      setToken('mock-token');
      return { ...mockUser, email };
    },
    async () => {
      const { data } = await api.post<{ access: string; refresh: string }>('/token/', {
        email,
        password,
      });
      setToken(data.access);
      return (await api.get<User>('/accounts/me/')).data;
    },
  );
}

export function register(name: string, email: string, password: string): Promise<User> {
  return request(
    () => {
      setToken('mock-token');
      return { ...mockUser, name, email };
    },
    async () => {
      const { data } = await api.post<RegisterResponse>('/accounts/register/', {
        name,
        email,
        password,
      });
      setToken(data.access);
      return data.user;
    },
  );
}
