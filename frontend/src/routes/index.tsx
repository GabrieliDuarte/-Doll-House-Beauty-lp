import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom"
import { CARGOS_EQUIPE, getHomePath, useAuth, type Cargo } from "../features/auth/sessao"
import { LoginPage } from "../features/auth/LoginPage"
import { RegisterPage } from "../features/auth/RegisterPage"
import { ClientePage } from "../features/cliente/ClientePage"
import { AgendarPage } from "../features/agendamentos/AgendarPage"
import { AdminPage } from "../features/admin/AdminPage"

function RotaPrivada({ perfis }: { perfis?: Cargo[] }) {
  const { session } = useAuth()
  if (!session) return <Navigate to="/login" replace />
  if (perfis && !perfis.includes(session.cargo)) return <Navigate to={getHomePath(session.cargo)} replace />
  return <Outlet />
}

function RotaPublica() {
  const { session } = useAuth()
  return session ? <Navigate to={getHomePath(session.cargo)} replace /> : <Outlet />
}

function Inicio() {
  const { session } = useAuth()
  return <Navigate to={session ? getHomePath(session.cargo) : "/login"} replace />
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RotaPublica />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<RotaPrivada perfis={["cliente"]} />}>
          <Route path="/cliente" element={<ClientePage />} />
        </Route>

        <Route element={<RotaPrivada />}>
          <Route path="/agendar" element={<AgendarPage />} />
        </Route>

        <Route element={<RotaPrivada perfis={CARGOS_EQUIPE} />}>
          <Route path="/dashboard" element={<AdminPage />} />
        </Route>

        <Route path="*" element={<Inicio />} />
      </Routes>
    </BrowserRouter>
  )
}
