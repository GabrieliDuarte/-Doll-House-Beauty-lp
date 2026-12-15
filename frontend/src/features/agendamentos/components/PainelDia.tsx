import type { ReactNode } from "react";
import { EstadoVazio } from "../../../components/EstadoVazio";
import { ui } from "../../../components/ui";
import { formatarDataLonga, qtd } from "../../../lib/format";
import type { Agendamento } from "../types/agendamento.types";
import { AgendamentoItem } from "./AgendamentoItem";

interface PainelDiaProps {
  dia: string; // AAAA-MM-DD
  agendamentos: Agendamento[];
  acoes: (a: Agendamento) => ReactNode; // botões de cada atendimento
  estado?: string; // "Carregando..." / erro de carregamento (substitui a lista)
  erro?: string; // erro de uma ação (ex.: cancelar)
  extra?: (ativos: Agendamento[]) => string; // complemento do resumo do dia
  mostrarCliente?: boolean;
}

// Lista dos atendimentos do dia selecionado no calendário
export function PainelDia({ dia, agendamentos, acoes, estado, erro, extra, mostrarCliente }: PainelDiaProps) {
  const ativos = agendamentos.filter((a) => a.status !== "cancelado");

  return (
    <section className={`${ui.card} p-6 flex flex-col`}>
      <span className={ui.tag}>Dia selecionado</span>
      <h2 className="font-serif text-2xl text-stone-100 mt-1 first-letter:uppercase">{formatarDataLonga(dia)}</h2>
      <p className="text-xs text-stone-500 mt-1 mb-6">
        {ativos.length === 0
          ? "Nenhum agendamento"
          : qtd(ativos.length, "agendamento", "agendamentos") + (extra ? ` • ${extra(ativos)}` : "")}
      </p>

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
  );
}
