import { METODOS_PAGAMENTO } from '../config/financeiro';

export type MetodoPagamento = (typeof METODOS_PAGAMENTO)[number]; // só pode receber essas 4 strings
export type StatusComanda = 'aberta' | 'paga' | 'cancelada';

export interface IComanda {
  id: string;
  cliente_id: string;
  profissional_id: string;
  valor_total: number;
  metodo_pagamento: MetodoPagamento;
  status: StatusComanda;
  valor_comissao: number;
  criado_em: Date;
  atualizado_em: Date;
}