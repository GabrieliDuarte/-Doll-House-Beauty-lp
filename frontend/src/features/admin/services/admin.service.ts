import { api } from "../../../lib/api";
import type { Agendamento, Servico } from "../../agendamentos";
import type {
  AtualizarUsuarioInput,
  FiltroAgenda,
  MetodoPagamento,
  NovoMembroInput,
  ProdutoEstoque,
  ProdutoInput,
  ResumoDashboard,
  ServicoInput,
  Usuario,
} from "../types/admin.types";

// ---------- Métricas ----------
export async function buscarResumo(): Promise<ResumoDashboard> {
  const { data } = await api.get<ResumoDashboard>("/dashboard/resumo");
  return data;
}

// ---------- Serviços ----------
export async function criarServico(dados: ServicoInput): Promise<Servico> {
  const { data } = await api.post<Servico>("/servicos", dados);
  return data;
}

export async function atualizarServico(id: string, dados: Partial<ServicoInput>): Promise<Servico> {
  const { data } = await api.patch<Servico>(`/servicos/${id}`, dados);
  return data;
}

export async function excluirServico(id: string): Promise<void> {
  await api.delete(`/servicos/${id}`);
}

// ---------- Estoque ----------
export async function listarEstoque(): Promise<ProdutoEstoque[]> {
  const { data } = await api.get<ProdutoEstoque[]>("/estoque");
  return data;
}

export async function criarProduto(dados: ProdutoInput): Promise<void> {
  await api.post("/estoque", dados);
}

export async function atualizarProduto(id: string, dados: Partial<ProdutoInput>): Promise<void> {
  await api.patch(`/estoque/${id}`, dados);
}

export async function excluirProduto(id: string): Promise<void> {
  await api.delete(`/estoque/${id}`);
}

// ---------- Usuários & Equipe ----------
export async function listarUsuarios(): Promise<Usuario[]> {
  const { data } = await api.get<Usuario[]>("/usuarios");
  return data;
}

export async function cadastrarMembro(dados: NovoMembroInput): Promise<Usuario> {
  const { data } = await api.post<Usuario>("/usuarios", dados);
  return data;
}

export async function atualizarUsuario(id: string, dados: AtualizarUsuarioInput): Promise<Usuario> {
  const { data } = await api.patch<Usuario>(`/usuarios/${id}`, dados);
  return data;
}

export async function excluirUsuario(id: string): Promise<void> {
  await api.delete(`/usuarios/${id}`);
}

// ---------- Agenda Geral ----------
export async function listarAgendaGeral({ de, ate, profissionalId }: FiltroAgenda): Promise<Agendamento[]> {
  const { data } = await api.get<Agendamento[]>("/agendamentos", {
    params: { de, ate, profissional_id: profissionalId || undefined },
  });
  return data;
}

export async function concluirAgendamento(id: string, metodo_pagamento: MetodoPagamento): Promise<void> {
  await api.patch(`/agendamentos/${id}/concluir`, { metodo_pagamento });
}
