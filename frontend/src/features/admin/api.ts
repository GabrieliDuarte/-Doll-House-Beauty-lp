import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { api, buscar, chaves } from "../../lib/api"
import type { Agendamento } from "../agendamentos/tipos"
import type {
  FiltroAgenda,
  MetodoPagamento,
  NovoMembroInput,
  ProdutoEstoque,
  ProdutoInput,
  ResumoDashboard,
  ServicoInput,
  Usuario,
} from "./tipos"

type Chave = readonly unknown[]

function useAcao<T>(acao: (dados: T) => Promise<unknown>, ...chavesAfetadas: Chave[]) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: acao,
    onSuccess: () =>
      Promise.all(
        [chaves.resumo, ...chavesAfetadas].map((queryKey) => queryClient.invalidateQueries({ queryKey }))
      ),
  })
}

interface Salvar<T> {
  id?: string
  dados: Partial<T>
}

const salvarEm = (url: string) => ({ id, dados }: Salvar<unknown>) =>
  id ? api.patch(`${url}/${id}`, dados) : api.post(url, dados)

const excluirEm = (url: string) => (id: string) => api.delete(`${url}/${id}`)

export const useResumo = () => useQuery({ queryKey: chaves.resumo, queryFn: () => buscar<ResumoDashboard>("/dashboard/resumo") })

export const useSalvarServico = () => useAcao<Salvar<ServicoInput>>(salvarEm("/servicos"), chaves.servicos)
export const useExcluirServico = () => useAcao(excluirEm("/servicos"), chaves.servicos)

export const useEstoque = () => useQuery({ queryKey: chaves.estoque, queryFn: () => buscar<ProdutoEstoque[]>("/estoque") })
export const useSalvarProduto = () => useAcao<Salvar<ProdutoInput>>(salvarEm("/estoque"), chaves.estoque)
export const useExcluirProduto = () => useAcao(excluirEm("/estoque"), chaves.estoque)

export const useUsuarios = () => useQuery({ queryKey: chaves.usuarios, queryFn: () => buscar<Usuario[]>("/usuarios") })
export const useCadastrarMembro = () =>
  useAcao((dados: NovoMembroInput) => api.post("/usuarios", dados), chaves.usuarios, chaves.profissionais)
export const useAtualizarUsuario = () =>
  useAcao<Salvar<Usuario>>(salvarEm("/usuarios"), chaves.usuarios, chaves.profissionais)
export const useExcluirUsuario = () => useAcao(excluirEm("/usuarios"), chaves.usuarios, chaves.profissionais)

export function useAgendaGeral({ de, ate, profissionalId }: FiltroAgenda) {
  return useQuery({
    queryKey: [...chaves.agendamentos, "geral", de, ate, profissionalId],
    queryFn: () => buscar<Agendamento[]>("/agendamentos", { de, ate, profissional_id: profissionalId || undefined }),
  })
}

export const useConcluirAgendamento = () =>
  useAcao(
    ({ id, metodo }: { id: string; metodo: MetodoPagamento }) =>
      api.patch(`/agendamentos/${id}/concluir`, { metodo_pagamento: metodo }),
    chaves.agendamentos
  )
