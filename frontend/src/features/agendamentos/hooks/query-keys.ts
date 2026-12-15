export const agendamentosKeys = {
  todos: ["agendamentos"] as const,
  meus: () => [...agendamentosKeys.todos, "meus"] as const,
  disponibilidade: (profissionalId: string, data: string, duracao: number) =>
    [...agendamentosKeys.todos, "disponibilidade", profissionalId, data, duracao] as const,
  servicos: ["servicos"] as const,
  profissionais: ["profissionais"] as const,
  clientes: ["clientes"] as const,
};
