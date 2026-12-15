import { METODOS_PAGAMENTO } from "../config/financeiro"

export const STATUS_COMANDA = ["aberta", "paga", "cancelada"] as const
export type StatusComanda = (typeof STATUS_COMANDA)[number]
export type MetodoPagamento = (typeof METODOS_PAGAMENTO)[number]

export interface IComanda {
    id: string
    agendamento_id?: string | null
    cliente_id: string
    profissional_id: string
    valor_total: number
    metodo_pagamento: MetodoPagamento
    status: StatusComanda
    valor_comissao: number
    criado_em: Date
    atualizado_em: Date
}

export interface CriarComanda {
    cliente_id: string
    profissional_id: string
    valor_total: number
    metodo_pagamento: MetodoPagamento
    status?: StatusComanda
    valor_comissao?: number
}
