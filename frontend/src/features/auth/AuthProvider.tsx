import { useState, type ReactNode } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { AuthContext, clearSession, readSession, saveSession, type Session } from "./sessao"

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [session, setSession] = useState<Session | null>(readSession)

  function handleLoginSuccess(nova: Session) {
    saveSession(nova)
    setSession(nova)
  }

  function signOut() {
    clearSession()
    setSession(null)
    queryClient.clear()
  }

  return <AuthContext.Provider value={{ session, signOut, handleLoginSuccess }}>{children}</AuthContext.Provider>
}
