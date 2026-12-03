export interface IAnamnese {
  id: string;
  cliente_id: string;
  profissional_id: string;
  alergias?: string;
  historico_quimico?: string;
  condicao_couro_cabeludo?: string;
  observacoes?: string;
  criado_em: Date;
  atualizado_em: Date;
}