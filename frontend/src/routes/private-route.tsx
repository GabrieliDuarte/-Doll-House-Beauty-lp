import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../features/auth";

export function PrivateRoute() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}