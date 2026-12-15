import type { ReactNode } from "react"
import { EstadoVazio, Selo } from "../../components/Elementos"
import { ui } from "../../components/ui"
import { formatarDataLonga, formatarDuracao, formatarHora, formatarMoeda, qtd } from "../../lib/format"
import type { Agendamento, StatusAgendamento } from "./tipos"

const STATUS: Record<StatusAgendamento, { texto: string; classe: string }> = {
  pendente: { texto: "Pendente", classe: "border-amber-300/30 text-amber-200/90" },
  confirmado: { texto: "Confirmado", classe: "border-emerald-400/30 text-emerald-300/90" },
  concluido: { texto: "Concluído", classe: "border-stone-600 text-stone-300" },
  cancelado: { texto: "Cancelado", classe: "border-red-400/30 text-red-300/80" },
}

interface ItemProps {
  agendamento: Agendamento
  mostrarCliente?: boolean
  acoes?: ReactNode
}

function AgendamentoItem({ agendamento: a, mostrarCliente, acoes }: ItemProps) {
  return (
    <article
      className={`border border-stone-900 bg-black rounded-xl p-5 flex flex-col gap-4 ${
        a.status === "cancelado" ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-serif text-2xl text-stone-100">{formatarHora(a.data_hora)}</span>
          <span className="text-xs text-stone-500 ml-2">{formatarDuracao(a.duracao_total_minutos)}</span>
        </div>
        <Selo {...STATUS[a.status]} />
      </div>

      <ul className="flex flex-col gap-1">
        {a.servicos.map((s) => (
          <li key={s.id} className="text-sm text-stone-200">
            {s.nome}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-end justify-between gap-3 border-t border-stone-900 pt-4">
        <div className="flex flex-col gap-1 text-xs text-stone-500">
          {mostrarCliente && (
            <span>
              Cliente: <span className="text-stone-300">{a.cliente_nome}</span>
            </span>
          )}
          <span>
            Profissional: <span className="text-stone-300">{a.profissional_nome}</span>
          </span>
          <span className="text-stone-100 text-base font-serif mt-1">{formatarMoeda(a.valor_total)}</span>
        </div>
        {acoes && <div className="flex gap-2">{acoes}</div>}
      </div>
    </article>
  )
}

interface PainelDiaProps {
  dia: string
  agendamentos: Agendamento[]
  acoes: (a: Agendamento) => ReactNode
  estado?: string
  erro?: string
  extra?: (ativos: Agendamento[]) => string
  mostrarCliente?: boolean
}

export function PainelDia({ dia, agendamentos, acoes, estado, erro, extra, mostrarCliente }: PainelDiaProps) {
  const ativos = agendamentos.filter((a) => a.status !== "cancelado")
  const resumo = ativos.length
    ? qtd(ativos.length, "agendamento", "agendamentos") + (extra ? ` • ${extra(ativos)}` : "")
    : "Nenhum agendamento"

  return (
    <section className={`${ui.card} p-6 flex flex-col`}>
      <span className={ui.tag}>Dia selecionado</span>
      <h2 className="font-serif text-2xl text-stone-100 mt-1 first-letter:uppercase">{formatarDataLonga(dia)}</h2>
      <p className="text-xs text-stone-500 mt-1 mb-6">{resumo}</p>

      {erro && <p className={`${ui.erro} mb-4`}>{erro}</p>}

      {estado ? (
        <EstadoVazio>{estado}</EstadoVazio>
      ) : agendamentos.length === 0 ? (
        <EstadoVazio>Nenhum atendimento marcado para esta data.</EstadoVazio>
      ) : (
        <div className="flex flex-col gap-3">
          {agendamentos.map((a) => (
            <AgendamentoItem key={a.id} agendamento={a} mostrarCliente={mostrarCliente} acoes={acoes(a)} />
          ))}
        </div>
      )}
    </section>
  )
}
