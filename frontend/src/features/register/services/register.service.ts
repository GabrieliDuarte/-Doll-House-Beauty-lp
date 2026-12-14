import { api } from "../../../lib/api";

export interface RegisterData {
  nome: string;
  email: string;
  senha: string;
  cargo?: string;
}

export async function registerEmployee(data: RegisterData) {
  const response = await api.post("/usuarios", {
    nome: data.nome,
    email: data.email,
    senha: data.senha,
    cargo: data.cargo || "profissional",
  });

  return response.data;
}