import { createContext, useContext } from "react"

export type Cargo = "admin" | "recepcionista" | "profissional" | "cliente"

export interface Session {
  id: string
  nome: string
  email: string
  cargo: Cargo
  token: string
}

interface AuthContextData {
  session: Session | null
  signOut: () => void
  handleLoginSuccess: (session: Session) => void
}

export const CARGOS_EQUIPE: Cargo[] = ["admin", "recepcionista", "profissional"]

export const CARGOS_LABEL: Record<Cargo, string> = {
  admin: "Administrador",
  recepcionista: "Recepcionista",
  profissional: "Profissional / Especialista",
  cliente: "Cliente",
}

export function getHomePath(cargo?: Cargo | null): string {
  return cargo === "cliente" ? "/cliente" : "/dashboard"
}

const SESSION_KEY = "dollhouse_session"
const LEGADO_TOKEN_KEY = "dollhouse_token"

function tokenExpirado(token: string): boolean {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
    const { exp } = JSON.parse(atob(payload))
    return typeof exp === "number" && exp * 1000 <= Date.now()
  } catch {
    return true
  }
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(LEGADO_TOKEN_KEY)
}

export function saveSession(session: Session): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

function lerSessaoSalva(): Session | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null")
  } catch {
    return null
  }
}

export function readSession(): Session | null {
  const session = lerSessaoSalva()
  if (session?.token && session.cargo && !tokenExpirado(session.token)) return session
  clearSession()
  return null
}

export function getToken(): string | null {
  return readSession()?.token ?? null
}

export const AuthContext = createContext<AuthContextData | undefined>(undefined)

export function useAuth(): AuthContextData {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth deve ser usado dentro de um AuthProvider")
  return context
}
