import { chaveData } from "../../../lib/format";
import type { Agendamento } from "../types/agendamento.types";

// Ainda pode ser concluído ou cancelado
export const emAberto = (a: Agendamento) => a.status === "pendente" || a.status === "confirmado";

export interface AgendamentosPorDia {
  porDia: Map<string, Agendamento[]>; // AAAA-MM-DD -> agendamentos do dia
  diasMarcados: Set<string>; // dias com horário ativo (não cancelado)
}

export function agruparPorDia(agendamentos: Agendamento[]): AgendamentosPorDia {
  const porDia = new Map<string, Agendamento[]>();
  const diasMarcados = new Set<string>();

  for (const a of agendamentos) {
    const chave = chaveData(a.data_hora);
    const doDia = porDia.get(chave);
    if (doDia) doDia.push(a);
    else porDia.set(chave, [a]);
    if (a.status !== "cancelado") diasMarcados.add(chave);
  }

  return { porDia, diasMarcados };
}

// Próximos atendimentos em aberto, do mais próximo ao mais distante
export function proximosAgendamentos(agendamentos: Agendamento[], agora = Date.now()): Agendamento[] {
  return agendamentos
    .filter((a) => emAberto(a) && new Date(a.data_hora).getTime() > agora)
    .sort((a, b) => new Date(a.data_hora).getTime() - new Date(b.data_hora).getTime());
}
