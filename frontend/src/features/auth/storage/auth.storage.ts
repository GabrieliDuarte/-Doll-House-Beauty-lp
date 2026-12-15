import type { Session } from "../types/auth.types";

const SESSION_KEY = "dollhouse_session";
const LEGADO_TOKEN_KEY = "dollhouse_token"; // versões antigas guardavam o token separado

// Lê o "exp" do JWT (sem validar assinatura — isso é papel do back-end)
function isTokenExpired(token: string): boolean {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(payload));
    return typeof exp === "number" && exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

export function readSession(): Session | null {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    const session = JSON.parse(raw) as Session;
    if (!session?.token || !session?.cargo || isTokenExpired(session.token)) {
      clearSession();
      return null;
    }
    return session;
  } catch {
    clearSession();
    return null;
  }
}

export function getToken(): string | null {
  return readSession()?.token ?? null;
}

export function saveSession(session: Session): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(LEGADO_TOKEN_KEY);
}
