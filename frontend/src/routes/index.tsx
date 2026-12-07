import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage, AuthProvider } from "../features/auth";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import { PrivateRoute } from "./private-route";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
         
          <Route path="/login" element={<LoginPage />} />

      
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}