import axios, { isAxiosError } from "axios";
import { getToken, clearSession } from "../features/auth/storage/auth.storage";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Token expirado/inválido em rota protegida: encerra a sessão e volta ao login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthRoute = error.config?.url?.startsWith("/auth/");
    if (isAxiosError(error) && error.response?.status === 401 && !isAuthRoute) {
      clearSession();
      window.location.assign("/login");
    }
    return Promise.reject(error);
  }
);

// Extrai a mensagem de erro enviada pelo back-end (sempre no formato { error })
export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError<{ error?: string }>(error)) {
    return error.response?.data?.error || fallback;
  }
  return fallback;
}
