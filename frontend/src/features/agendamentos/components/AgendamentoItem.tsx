import type { ReactNode } from "react";
import { formatarDuracao, formatarHora, formatarMoeda } from "../../../lib/format";
import type { Agendamento } from "../types/agendamento.types";
import { StatusBadge } from "./StatusBadge";

interface AgendamentoItemProps {
  agendamento: Agendamento;
  mostrarCliente?: boolean; // painel da equipe
  acoes?: ReactNode;
}

export function AgendamentoItem({ agendamento, mostrarCliente, acoes }: AgendamentoItemProps) {
  const cancelado = agendamento.status === "cancelado";

  return (
    <article
      className={`border border-stone-900 bg-black rounded-xl p-5 flex flex-col gap-4 ${cancelado ? "opacity-60" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-serif text-2xl text-stone-100">{formatarHora(agendamento.data_hora)}</span>
          <span className="text-xs text-stone-500 ml-2">{formatarDuracao(agendamento.duracao_total_minutos)}</span>
        </div>
        <StatusBadge status={agendamento.status} />
      </div>

      <ul className="flex flex-col gap-1">
        {agendamento.servicos.map((s) => (
          <li key={s.id} className="text-sm text-stone-200">
            {s.nome}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-end justify-between gap-3 border-t border-stone-900 pt-4">
        <div className="flex flex-col gap-1 text-xs text-stone-500">
          {mostrarCliente && (
            <span>
              Cliente: <span className="text-stone-300">{agendamento.cliente_nome}</span>
            </span>
          )}
          <span>
            Profissional: <span className="text-stone-300">{agendamento.profissional_nome}</span>
          </span>
          <span className="text-stone-100 text-base font-serif mt-1">{formatarMoeda(agendamento.valor_total)}</span>
        </div>
        {acoes && <div className="flex gap-2">{acoes}</div>}
      </div>
    </article>
  );
}
