export const STATUS_AGENDAMENTO = ['pendente', 'confirmado', 'concluido', 'cancelado'] as const;
export type StatusAgendamento = (typeof STATUS_AGENDAMENTO)[number];

export interface IAgendamento {
  id: string;
  cliente_id: string;
  profissional_id: string;
  servico_id: string; // serviço principal (o primeiro da lista)
  data_hora: Date;
  status: StatusAgendamento;
  duracao_total_minutos?: number | null;
  observacoes?: string;
  criado_em: Date;
  atualizado_em: Date;
}

export interface IAgendamentoServico {
  id: string;
  nome: string;
  preco: number;
  duracao_minutos: number;
}

// Agendamento com nomes e procedimentos — formato devolvido pela API
export interface IAgendamentoDetalhado extends IAgendamento {
  cliente_nome: string;
  profissional_nome: string;
  servicos: IAgendamentoServico[];
  valor_total: number;
  duracao_total_minutos: number;
}

export interface IFiltroAgendamentos {
  id?: string;
  cliente_id?: string;
  profissional_id?: string;
  de?: Date;
  ate?: Date;
}
