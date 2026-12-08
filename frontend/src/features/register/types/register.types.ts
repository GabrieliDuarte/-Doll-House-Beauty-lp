export interface Session {
  token: string;
  user?: {
    id: number;
    nome: string;
    email: string;
    id_cargo?: number;
  };
  nome?: string;
  email?: string;
  id_cargo?: number;
}

export interface LoginCredentials {
  email: string;
  senha?: string;
  password?: string; 
}

export interface AuthContextData {
  session: Session | null;
  isAuthenticated: boolean;
  signIn: (credentials: LoginCredentials) => Promise<void>;
  signOut: () => void;
  handleLoginSuccess: (newSession: Session) => void;
}