import type { LoginCredentials, Session } from "../types/auth.types";

export async function login(credentials: LoginCredentials): Promise<Session> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    nome: "Equipe Doll House",
    email: credentials.email,
    id_cargo: "admin-jureru",
    token: "token-jwt-dollhouse-falso",
  };
}