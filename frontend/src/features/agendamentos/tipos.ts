export type StatusAgendamento = "pendente" | "confirmado" | "concluido" | "cancelado"

export interface Servico {
  id: string
  nome: string
  descricao?: string | null
  preco: number
  duracao_minutos: number
  ativo: boolean
}

export interface Profissional {
  id: string
  nome: string
}

export interface ClienteResumo {
  id: string
  nome: string
  email?: string | null
  telefone: string
}

export interface Agendamento {
  id: string
  cliente_id: string
  cliente_nome: string
  profissional_id: string
  profissional_nome: string
  data_hora: string
  status: StatusAgendamento
  observacoes?: string | null
  servicos: Pick<Servico, "id" | "nome" | "preco" | "duracao_minutos">[]
  valor_total: number
  duracao_total_minutos: number
}

export interface Horario {
  hora: string
  disponivel: boolean
}

export interface CriarAgendamentoData {
  cliente_id?: string
  profissional_id: string
  servico_ids: string[]
  data_hora: string
  observacoes?: string
}

export interface MesAno {
  ano: number
  mes: number
}
