export type Cargo = "admin" | "recepcionista" | "profissional" | "cliente";

export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface RegisterData {
  nome: string;
  email: string;
  telefone: string;
  senha: string;
}

export interface Session {
  id: string;
  nome: string;
  email: string;
  cargo: Cargo;
  token: string;
}

// Formato devolvido por POST /auth/login e POST /auth/register
export interface AuthResponse {
  token: string;
  user: {
    id: string;
    nome: string;
    email: string;
    cargo: Cargo;
  };
}

export interface AuthContextData {
  session: Session | null;
  signOut: () => void;
  handleLoginSuccess: (session: Session) => void;
}
