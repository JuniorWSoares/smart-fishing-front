import axios from 'axios';
import { readStorage, writeStorage } from '../lib/storage';

const TOKEN_KEY = 'smartfishing.token';

export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api',
  timeout: 10_000,
});

export function getToken(): string | null {
  return readStorage<string>(TOKEN_KEY);
}

export function setToken(token: string | null): void {
  writeStorage(TOKEN_KEY, token);
}

// Envia o JWT (simplejwt) em todas as requisições.
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Executa o mock (com latência simulada) quando VITE_USE_MOCK=true,
 * ou a chamada real à API caso contrário.
 */
export async function request<T>(mock: () => T, real: () => Promise<T>): Promise<T> {
  if (USE_MOCK) {
    await delay();
    return mock();
  }
  return real();
}
