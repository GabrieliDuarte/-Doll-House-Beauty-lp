import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { agendamentosKeys, cancelarAgendamento, listarServicos } from "../../agendamentos";
import {
  atualizarProduto,
  atualizarServico,
  atualizarUsuario,
  buscarResumo,
  cadastrarMembro,
  concluirAgendamento,
  criarProduto,
  criarServico,
  excluirProduto,
  excluirServico,
  excluirUsuario,
  listarAgendaGeral,
  listarEstoque,
  listarUsuarios,
} from "../services/admin.service";
import type {
  AtualizarUsuarioInput,
  FiltroAgenda,
  MetodoPagamento,
  NovoMembroInput,
  ProdutoInput,
  ServicoInput,
} from "../types/admin.types";

export const adminKeys = {
  resumo: ["admin", "resumo"] as const,
  estoque: ["admin", "estoque"] as const,
  usuarios: ["admin", "usuarios"] as const,
  agenda: (filtro: FiltroAgenda) => [...agendamentosKeys.todos, "geral", filtro] as const,
};

// Invalida a lista alterada + as métricas do topo
function useInvalidar() {
  const queryClient = useQueryClient();
  return (...chaves: readonly (readonly unknown[])[]) =>
    Promise.all(
      [adminKeys.resumo, ...chaves].map((queryKey) => queryClient.invalidateQueries({ queryKey }))
    );
}

// ---------- Métricas ----------
export function useResumo() {
  return useQuery({ queryKey: adminKeys.resumo, queryFn: buscarResumo });
}

// ---------- Serviços (todos, inclusive inativos) ----------
export function useServicosAdmin() {
  return useQuery({ queryKey: agendamentosKeys.servicos, queryFn: listarServicos });
}

export function useSalvarServico() {
  const invalidar = useInvalidar();
  return useMutation({
    mutationFn: ({ id, dados }: { id?: string; dados: Partial<ServicoInput> }) =>
      id ? atualizarServico(id, dados) : criarServico(dados as ServicoInput),
    onSuccess: () => invalidar(agendamentosKeys.servicos),
  });
}

export function useExcluirServico() {
  const invalidar = useInvalidar();
  return useMutation({ mutationFn: excluirServico, onSuccess: () => invalidar(agendamentosKeys.servicos) });
}

// ---------- Estoque ----------
export function useEstoque() {
  return useQuery({ queryKey: adminKeys.estoque, queryFn: listarEstoque });
}

export function useSalvarProduto() {
  const invalidar = useInvalidar();
  return useMutation({
    mutationFn: ({ id, dados }: { id?: string; dados: Partial<ProdutoInput> }) =>
      id ? atualizarProduto(id, dados) : criarProduto(dados as ProdutoInput),
    onSuccess: () => invalidar(adminKeys.estoque),
  });
}

export function useExcluirProduto() {
  const invalidar = useInvalidar();
  return useMutation({ mutationFn: excluirProduto, onSuccess: () => invalidar(adminKeys.estoque) });
}

// ---------- Usuários & Equipe ----------
export function useUsuarios() {
  return useQuery({ queryKey: adminKeys.usuarios, queryFn: listarUsuarios });
}

export function useCadastrarMembro() {
  const invalidar = useInvalidar();
  return useMutation({
    mutationFn: (dados: NovoMembroInput) => cadastrarMembro(dados),
    onSuccess: () => invalidar(adminKeys.usuarios, agendamentosKeys.profissionais),
  });
}

export function useAtualizarUsuario() {
  const invalidar = useInvalidar();
  return useMutation({
    mutationFn: ({ id, dados }: { id: string; dados: AtualizarUsuarioInput }) => atualizarUsuario(id, dados),
    onSuccess: () => invalidar(adminKeys.usuarios, agendamentosKeys.profissionais),
  });
}

export function useExcluirUsuario() {
  const invalidar = useInvalidar();
  return useMutation({
    mutationFn: excluirUsuario,
    onSuccess: () => invalidar(adminKeys.usuarios, agendamentosKeys.profissionais),
  });
}

// ---------- Agenda Geral ----------
export function useAgendaGeral(filtro: FiltroAgenda) {
  return useQuery({ queryKey: adminKeys.agenda(filtro), queryFn: () => listarAgendaGeral(filtro) });
}

export function useConcluirAgendamento() {
  const invalidar = useInvalidar();
  return useMutation({
    mutationFn: ({ id, metodo }: { id: string; metodo: MetodoPagamento }) => concluirAgendamento(id, metodo),
    onSuccess: () => invalidar(agendamentosKeys.todos),
  });
}

export function useCancelarAgendamentoAdmin() {
  const invalidar = useInvalidar();
  return useMutation({ mutationFn: cancelarAgendamento, onSuccess: () => invalidar(agendamentosKeys.todos) });
}
