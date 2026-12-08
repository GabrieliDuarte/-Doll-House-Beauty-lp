export const authStorage = {
  getToken(): string | null {
    return localStorage.getItem("dollhouse_token");
  },
  setToken(token: string): void {
    localStorage.setItem("dollhouse_token", token);
  },
  removeToken(): void {
    localStorage.removeItem("dollhouse_token");
  },
};

export function readSession() {
  const token = localStorage.getItem("dollhouse_token");
  if (!token) return null;
  return { token, user: { name: "Admin" } };
}

export function saveSession(session: any) {
  if (session?.token) {
    localStorage.setItem("dollhouse_token", session.token);
  }
}

export function clearSession() {
  localStorage.removeItem("dollhouse_token");
}