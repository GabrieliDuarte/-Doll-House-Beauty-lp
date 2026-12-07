import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage, AuthProvider } from "../features/auth";
import { RegisterPage } from "../features/register";
import { DashboardPage } from "../features/dashboard";
import { PrivateRoute } from "./private-route";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rotas Públicas */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Rotas Privadas (Área Logada) */}
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>

          {/* Redirecionamento padrão */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}