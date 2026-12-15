import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  buscarDisponibilidade,
  cancelarAgendamento,
  criarAgendamento,
  listarMeusAgendamentos,
} from "../services/agendamentos.service";
import type { CriarAgendamentoData } from "../types/agendamento.types";
import { agendamentosKeys } from "./query-keys";

export function useMeusAgendamentos() {
  return useQuery({
    queryKey: agendamentosKeys.meus(),
    queryFn: listarMeusAgendamentos,
  });
}

// Só consulta quando profissional, data e procedimentos já foram escolhidos
export function useDisponibilidade(profissionalId: string | null, data: string, duracao: number) {
  return useQuery({
    queryKey: agendamentosKeys.disponibilidade(profissionalId ?? "", data, duracao),
    queryFn: () => buscarDisponibilidade({ profissionalId: profissionalId!, data, duracao }),
    enabled: !!profissionalId && !!data && duracao > 0,
    staleTime: 0, // horários mudam a todo momento: sempre busca de novo
  });
}

export function useCriarAgendamento() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dados: CriarAgendamentoData) => criarAgendamento(dados),
    onSettled: () => queryClient.invalidateQueries({ queryKey: agendamentosKeys.todos }),
  });
}

export function useCancelarAgendamento() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => cancelarAgendamento(id),
    onSettled: () => queryClient.invalidateQueries({ queryKey: agendamentosKeys.todos }),
  });
}
