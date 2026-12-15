import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../features/auth/sessao"
import { LogoMarca } from "./LogoMarca"
import { ui } from "./ui"

const LARGURAS = { "5xl": "max-w-5xl", "6xl": "max-w-6xl", "7xl": "max-w-7xl" } as const

export function CabecalhoApp({ largura, children }: { largura: keyof typeof LARGURAS; children: ReactNode }) {
  return (
    <header className="border-b border-stone-900 bg-black">
      <div className={`${LARGURAS[largura]} mx-auto px-6 py-5 flex items-center justify-between gap-4`}>
        <LogoMarca />
        {children}
      </div>
    </header>
  )
}

export function UsuarioLogado({ detalhe }: { detalhe: ReactNode }) {
  const { session, signOut } = useAuth()

  return (
    <div className="flex items-center gap-5">
      <div className="hidden sm:flex flex-col text-right">
        <span className="text-sm text-stone-200 font-medium">{session?.nome}</span>
        <span className="text-xs text-stone-500">{detalhe}</span>
      </div>
      <button onClick={signOut} className={`${ui.btnSecundario} text-xs px-4`}>
        Sair
      </button>
    </div>
  )
}

export function BannerBoasVindas({ tag, titulo, descricao }: { tag: string; titulo: string; descricao: string }) {
  return (
    <section className={`${ui.card} p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6`}>
      <div>
        <span className={ui.tag}>{tag}</span>
        <h1 className="font-serif text-4xl tracking-tight text-stone-100 mt-2">{titulo}</h1>
        <p className="text-sm text-stone-400 font-light mt-2">{descricao}</p>
      </div>
      <Link to="/agendar" className={`${ui.btnPrimario} px-6 py-3.5 text-center`}>
        Novo Agendamento
      </Link>
    </section>
  )
}
