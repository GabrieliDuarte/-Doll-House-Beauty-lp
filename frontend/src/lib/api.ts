import axios, { isAxiosError } from "axios"
import { clearSession, getToken } from "../features/auth/sessao"

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const rotaDeLogin = error.config?.url?.startsWith("/auth/")
    if (isAxiosError(error) && error.response?.status === 401 && !rotaDeLogin) {
      clearSession()
      window.location.assign("/login")
    }
    return Promise.reject(error)
  }
)

export async function buscar<T>(url: string, params?: object): Promise<T> {
  const { data } = await api.get<T>(url, { params })
  return data
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError<{ error?: string }>(error)) return error.response?.data?.error || fallback
  return fallback
}

export const chaves = {
  agendamentos: ["agendamentos"] as const,
  servicos: ["servicos"] as const,
  profissionais: ["profissionais"] as const,
  clientes: ["clientes"] as const,
  resumo: ["admin", "resumo"] as const,
  estoque: ["admin", "estoque"] as const,
  usuarios: ["admin", "usuarios"] as const,
}
