export type StatusAgendamento = 'pendente' | 'confirmado' | 'concluido' | 'cancelado';

export interface IAgendamento {
  id: string;
  cliente_id: string;
  profissional_id: string;
  servico_id: string;
  data_hora: Date;
  status: StatusAgendamento;
  observacoes?: string;
  criado_em: Date;
  atualizado_em: Date;
}