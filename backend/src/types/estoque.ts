export type CategoriaEstoque = 'interno' | 'revenda';

export interface IItemEstoque {
  id: string;
  nome: string;
  categoria: CategoriaEstoque;
  quantidade: number;
  quantidade_minima: number;
  preco_unitario: number;
  criado_em: Date;
  atualizado_em: Date;
}

export interface CreateEstoqueRepoDTO {
  nome: string
  categoria: CategoriaEstoque
  quantidade?: number
  quantidade_minima?: number
  preco_unitario: number
}

export interface UpdateEstoqueRepoDTO {
  nome?: string
  categoria?: CategoriaEstoque
  quantidade?: number
  quantidade_minima?: number
  preco_unitario?: number
}