export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface Session {
  nome: string;
  email: string;
  cargo?: string;
  id_cargo?: string;
  token: string;
}

export interface AuthContextData {
  session: Session | null;
  isAuthenticated: boolean;
  signIn: (credentials: LoginCredentials) => Promise<void>;
  signOut: () => void;
  handleLoginSuccess: (session: Session) => void;
}