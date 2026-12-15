import { useQuery } from "@tanstack/react-query";
import { listarClientes, listarProfissionais, listarServicos } from "../services/agendamentos.service";
import { agendamentosKeys } from "./query-keys";

// Procedimentos ativos (a tela de agendamento não mostra os inativos)
export function useServicosAtivos() {
  return useQuery({
    queryKey: agendamentosKeys.servicos,
    queryFn: listarServicos,
    select: (servicos) => servicos.filter((s) => s.ativo),
  });
}

export function useProfissionais() {
  return useQuery({
    queryKey: agendamentosKeys.profissionais,
    queryFn: listarProfissionais,
  });
}

// Só para a equipe (agendar em nome de uma cliente)
export function useClientes() {
  return useQuery({ queryKey: agendamentosKeys.clientes, queryFn: listarClientes });
}
