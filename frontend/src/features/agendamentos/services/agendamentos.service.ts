import { api } from "../../../lib/api";
import type {
  Agendamento,
  ClienteResumo,
  CriarAgendamentoData,
  DisponibilidadeParams,
  Horario,
  Profissional,
  Servico,
} from "../types/agendamento.types";

// DECIMAL já chega como número (conversão feita no back-end, em database/knex.ts)
export async function listarServicos(): Promise<Servico[]> {
  const { data } = await api.get<Servico[]>("/servicos");
  return data;
}

export async function listarProfissionais(): Promise<Profissional[]> {
  const { data } = await api.get<Profissional[]>("/usuarios/profissionais");
  return data;
}

export async function listarMeusAgendamentos(): Promise<Agendamento[]> {
  const { data } = await api.get<Agendamento[]>("/agendamentos/meus");
  return data;
}

export async function buscarDisponibilidade({ profissionalId, data, duracao }: DisponibilidadeParams): Promise<Horario[]> {
  const { data: resposta } = await api.get<{ horarios: Horario[] }>("/agendamentos/disponibilidade", {
    params: { profissional_id: profissionalId, data, duracao },
  });
  return resposta.horarios;
}

export async function criarAgendamento(dados: CriarAgendamentoData): Promise<Agendamento> {
  const { data } = await api.post<Agendamento>("/agendamentos", dados);
  return data;
}

export async function cancelarAgendamento(id: string): Promise<Agendamento> {
  const { data } = await api.patch<Agendamento>(`/agendamentos/${id}/cancelar`);
  return data;
}

// Equipe: fichas de clientes (para agendar em nome delas)
export async function listarClientes(): Promise<ClienteResumo[]> {
  const { data } = await api.get<ClienteResumo[]>("/clientes");
  return [...data].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}
