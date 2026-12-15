import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage, RegisterPage, CARGOS_EQUIPE, getHomePath, useAuth } from "../features/auth";
import { AdminDashboardPage } from "../features/admin";
import { ClientePage } from "../features/cliente";
import { AgendarPage } from "../features/agendamentos";
import { PrivateRoute, PublicOnlyRoute } from "./private-route";

function HomeRedirect() {
  const { session } = useAuth();
  return <Navigate to={session ? getHomePath(session.cargo) : "/login"} replace />;
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas Públicas (redirecionam se já estiver logado) */}
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Área do Cliente */}
        <Route element={<PrivateRoute allowedRoles={["cliente"]} />}>
          <Route path="/cliente" element={<ClientePage />} />
        </Route>

        {/* Novo agendamento: cliente agenda para si; equipe escolhe a cliente */}
        <Route element={<PrivateRoute />}>
          <Route path="/agendar" element={<AgendarPage />} />
        </Route>

        {/* Painel da Equipe */}
        <Route element={<PrivateRoute allowedRoles={CARGOS_EQUIPE} />}>
          <Route path="/dashboard" element={<AdminDashboardPage />} />
        </Route>

        {/* Redirecionamento padrão */}
        <Route path="*" element={<HomeRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}
