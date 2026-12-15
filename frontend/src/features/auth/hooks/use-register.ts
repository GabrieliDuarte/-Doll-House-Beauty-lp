import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { register } from "../services/auth.service";
import { useAuth } from "../contexts/auth.context";
import { getHomePath } from "../utils/perfil";
import type { RegisterData } from "../types/auth.types";

// Cria a conta de cliente e já entra no sistema
export function useRegister() {
  const { handleLoginSuccess } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterData) => register(data),
    onSuccess: (session) => {
      handleLoginSuccess(session);
      navigate(getHomePath(session.cargo), { replace: true });
    },
  });
}
