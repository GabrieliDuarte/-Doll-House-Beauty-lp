export type StatusAgendamento = "pendente" | "confirmado" | "concluido" | "cancelado";

export interface Servico {
  id: string;
  nome: string;
  descricao?: string | null;
  preco: number;
  duracao_minutos: number;
  ativo: boolean;
}

export interface Profissional {
  id: string;
  nome: string;
}

export interface AgendamentoServico {
  id: string;
  nome: string;
  preco: number;
  duracao_minutos: number;
}

export interface Agendamento {
  id: string;
  cliente_id: string;
  cliente_nome: string;
  profissional_id: string;
  profissional_nome: string;
  data_hora: string;
  status: StatusAgendamento;
  observacoes?: string | null;
  servicos: AgendamentoServico[];
  valor_total: number;
  duracao_total_minutos: number;
}

export interface Horario {
  hora: string; // "09:30"
  disponivel: boolean;
}

export interface DisponibilidadeParams {
  profissionalId: string;
  data: string; // AAAA-MM-DD
  duracao: number; // minutos
}

export interface ClienteResumo {
  id: string;
  nome: string;
  email?: string | null;
  telefone: string;
}

export interface CriarAgendamentoData {
  cliente_id?: string; // obrigatório quando a equipe agenda para uma cliente
  profissional_id: string;
  servico_ids: string[];
  data_hora: string; // ISO com fuso
  observacoes?: string;
}
