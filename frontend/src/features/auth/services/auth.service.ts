import { api } from "../../../lib/api";
import type { LoginCredentials, Session } from "../types/auth.types";

export async function login(credentials: LoginCredentials): Promise<Session> {
  const response = await api.post("/auth/login", {
    email: credentials.email,
    senha: credentials.senha,
  });

  const data = response.data;
  const userObj = data.user || data.usuario || data;

  return {
    token: data.token,
    nome: userObj.nome || "",
    email: userObj.email || credentials.email,
    cargo: userObj.cargo || "",
    id_cargo: userObj.id_cargo || userObj.cargo || "",
  };
}