import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth.service";
import { useAuth } from "../contexts/auth.context";
import { getHomePath } from "../utils/perfil";
import type { LoginCredentials } from "../types/auth.types";

export function useLogin() {
  const { handleLoginSuccess } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => login(credentials),
    onSuccess: (session) => {
      handleLoginSuccess(session);
      navigate(getHomePath(session.cargo), { replace: true });
    },
  });
}
