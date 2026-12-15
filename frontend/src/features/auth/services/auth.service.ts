import { api } from "../../../lib/api";
import type { AuthResponse, LoginCredentials, RegisterData, Session } from "../types/auth.types";

function toSession({ token, user }: AuthResponse): Session {
  return {
    token,
    id: user.id,
    nome: user.nome,
    email: user.email,
    cargo: user.cargo,
  };
}

export async function login(credentials: LoginCredentials): Promise<Session> {
  const { data } = await api.post<AuthResponse>("/auth/login", credentials);
  return toSession(data);
}

// Cadastro público: o back-end sempre cria o perfil "cliente"
export async function register(dados: RegisterData): Promise<Session> {
  const { data } = await api.post<AuthResponse>("/auth/register", dados);
  return toSession(data);
}
