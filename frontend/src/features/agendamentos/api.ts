import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { api, buscar, chaves } from "../../lib/api"
import type { Agendamento, ClienteResumo, CriarAgendamentoData, Horario, Profissional, Servico } from "./tipos"

function useInvalidarAgenda() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all(
      [chaves.agendamentos, chaves.resumo].map((queryKey) => queryClient.invalidateQueries({ queryKey }))
    )
}

export function useServicos() {
  return useQuery({ queryKey: chaves.servicos, queryFn: () => buscar<Servico[]>("/servicos") })
}

export function useProfissionais() {
  return useQuery({ queryKey: chaves.profissionais, queryFn: () => buscar<Profissional[]>("/usuarios/profissionais") })
}

export function useClientes() {
  return useQuery({ queryKey: chaves.clientes, queryFn: () => buscar<ClienteResumo[]>("/clientes") })
}

export function useMeusAgendamentos() {
  return useQuery({
    queryKey: [...chaves.agendamentos, "meus"],
    queryFn: () => buscar<Agendamento[]>("/agendamentos/meus"),
  })
}

export function useDisponibilidade(profissionalId: string | null, data: string, duracao: number) {
  return useQuery({
    queryKey: [...chaves.agendamentos, "disponibilidade", profissionalId, data, duracao],
    queryFn: async () => {
      const params = { profissional_id: profissionalId, data, duracao }
      return (await buscar<{ horarios: Horario[] }>("/agendamentos/disponibilidade", params)).horarios
    },
    enabled: !!profissionalId && !!data && duracao > 0,
    staleTime: 0,
  })
}

export function useCriarAgendamento() {
  const invalidar = useInvalidarAgenda()
  return useMutation({
    mutationFn: async (dados: CriarAgendamentoData) => (await api.post<Agendamento>("/agendamentos", dados)).data,
    onSettled: invalidar,
  })
}

export function useCancelarAgendamento() {
  const invalidar = useInvalidarAgenda()
  return useMutation({
    mutationFn: async (id: string) => (await api.patch<Agendamento>(`/agendamentos/${id}/cancelar`)).data,
    onSettled: invalidar,
  })
}
