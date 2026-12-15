import { Navigate, Outlet } from "react-router-dom";
import { useAuth, getHomePath } from "../features/auth";
import type { Cargo } from "../features/auth";

interface PrivateRouteProps {
  // Perfis que podem acessar. Sem a prop, basta estar logado.
  allowedRoles?: Cargo[];
}

export function PrivateRoute({ allowedRoles }: PrivateRouteProps) {
  const { session } = useAuth();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  // Logado, mas com perfil errado: manda para a área do próprio perfil
  if (allowedRoles && !allowedRoles.includes(session.cargo)) {
    return <Navigate to={getHomePath(session.cargo)} replace />;
  }

  return <Outlet />;
}

// Login/cadastro: quem já está logado vai direto para sua área
export function PublicOnlyRoute() {
  const { session } = useAuth();
  return session ? <Navigate to={getHomePath(session.cargo)} replace /> : <Outlet />;
}
