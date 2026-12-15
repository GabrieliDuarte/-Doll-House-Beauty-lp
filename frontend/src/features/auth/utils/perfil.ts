import type { Cargo } from "../types/auth.types";

// Perfis da equipe interna: acessam o painel /dashboard
export const CARGOS_EQUIPE: Cargo[] = ["admin", "recepcionista", "profissional"];

export const CARGOS_LABEL: Record<Cargo, string> = {
  admin: "Administrador",
  recepcionista: "Recepcionista",
  profissional: "Profissional / Especialista",
  cliente: "Cliente",
};

// Rota inicial de cada perfil após o login
export function getHomePath(cargo?: Cargo | null): string {
  return cargo === "cliente" ? "/cliente" : "/dashboard";
}
