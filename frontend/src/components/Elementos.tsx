import type { ReactNode } from "react"
import { ui } from "./ui"

export function Campo({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={ui.label}>
        {label}
      </label>
      {children}
    </div>
  )
}

export function EstadoVazio({ children, compacto }: { children: string; compacto?: boolean }) {
  return (
    <p
      className={`text-sm text-stone-500 font-light border border-dashed border-stone-800 px-4 text-center ${
        compacto ? "rounded-lg py-6" : "rounded-xl py-10"
      }`}
    >
      {children}
    </p>
  )
}

export function Selo({ texto, classe }: { texto: string; classe: string }) {
  return (
    <span className={`border rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-[0.15em] ${classe}`}>{texto}</span>
  )
}

export function SeloAtivo({ ativo }: { ativo: boolean }) {
  return (
    <Selo
      texto={ativo ? "Ativo" : "Inativo"}
      classe={ativo ? "border-emerald-400/30 text-emerald-300/90" : "border-stone-700 text-stone-500"}
    />
  )
}

interface CardMetricaProps {
  rotulo: string
  valor: string
  detalhe?: string
  icone?: ReactNode
  alerta?: boolean
  onClick?: () => void
}

export function CardMetrica({ rotulo, valor, detalhe, icone, alerta, onClick }: CardMetricaProps) {
  const classe = `${ui.card} p-6 text-left flex flex-col gap-2 min-w-0`
  const conteudo = (
    <>
      <div className="flex items-center justify-between">
        <span className={ui.tag}>{rotulo}</span>
        {icone && <span className="text-stone-600">{icone}</span>}
      </div>
      <span className="font-serif text-3xl text-stone-100 truncate">{valor}</span>
      {detalhe && <span className={`text-xs truncate ${alerta ? "text-amber-200/90" : "text-stone-500"}`}>{detalhe}</span>}
    </>
  )

  if (!onClick) return <div className={classe}>{conteudo}</div>

  return (
    <button onClick={onClick} className={`${classe} hover:border-stone-700 transition-colors cursor-pointer`}>
      {conteudo}
    </button>
  )
}

export function CabecalhoSecao({ titulo, descricao, acao }: { titulo: string; descricao: string; acao?: ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
      <div>
        <h2 className="font-serif text-2xl text-stone-100">{titulo}</h2>
        <p className="text-sm text-stone-500 font-light mt-1">{descricao}</p>
      </div>
      {acao}
    </div>
  )
}

interface ListaComEstadoProps<T> {
  itens: T[] | undefined
  carregando: boolean
  falhou: boolean
  nome: string
  vazio: string
  children: (itens: T[]) => ReactNode
}

export function ListaComEstado<T>({ itens, carregando, falhou, nome, vazio, children }: ListaComEstadoProps<T>) {
  if (carregando) return <EstadoVazio>{`Carregando ${nome}...`}</EstadoVazio>
  if (falhou) return <EstadoVazio>{`Não foi possível carregar ${nome}.`}</EstadoVazio>
  if (!itens?.length) return <EstadoVazio>{vazio}</EstadoVazio>
  return <>{children(itens)}</>
}
