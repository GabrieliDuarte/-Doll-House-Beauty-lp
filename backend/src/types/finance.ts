export type MetodoPagamento = 'pix' | 'cartao_credito' | 'cartao_debito' | 'dinheiro'; //só pode recebr essas 4 strings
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