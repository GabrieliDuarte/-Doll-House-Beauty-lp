import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { registerEmployee } from "../services/register.service";
import type { RegisterData } from "../types/register.types";

export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterData) => registerEmployee(data),
    onSuccess: () => {
      // Após cadastrar com sucesso, redireciona para o login
      alert("Cadastro realizado com sucesso! Faça login para continuar.");
      navigate("/login");
    },
  });
}