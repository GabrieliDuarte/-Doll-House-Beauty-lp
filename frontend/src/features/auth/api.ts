import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { api } from "../../lib/api"
import { getHomePath, useAuth, type Cargo, type Session } from "./sessao"

interface AuthResponse {
  token: string
  user: { id: string; nome: string; email: string; cargo: Cargo }
}

interface LoginData {
  email: string
  senha: string
}

interface RegisterData extends LoginData {
  nome: string
  telefone: string
}

function useEntrar<T>(rota: string) {
  const { handleLoginSuccess } = useAuth()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: async (dados: T): Promise<Session> => {
      const { data } = await api.post<AuthResponse>(rota, dados)
      const { id, nome, email, cargo } = data.user
      return { token: data.token, id, nome, email, cargo }
    },
    onSuccess: (session) => {
      handleLoginSuccess(session)
      navigate(getHomePath(session.cargo), { replace: true })
    },
  })
}

export const useLogin = () => useEntrar<LoginData>("/auth/login")
export const useRegister = () => useEntrar<RegisterData>("/auth/register")
