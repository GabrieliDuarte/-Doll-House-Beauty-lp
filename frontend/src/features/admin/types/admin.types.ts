import type { Cargo } from "../../auth";

export type Aba = "servicos" | "estoque" | "usuarios" | "agenda";

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  cargo: Cargo;
  telefone?: string | null;
  ativo: boolean;
  criado_em: string;
}

export type CategoriaEstoque = "interno" | "revenda";

export interface ProdutoEstoque {
  id: string;
  nome: string;
  categoria: CategoriaEstoque;
  quantidade: number;
  quantidade_minima: number;
  preco_unitario: number;
  ativo: boolean;
}

export type MetodoPagamento = "pix" | "cartao_credito" | "cartao_debito" | "dinheiro";

export interface ResumoDashboard {
  servicos: { total: number; ativos: number };
  estoque: { total: number; ativos: number; baixo: number };
  agendamentos: { hoje: number; futuros: number; total: number };
  faturamento: { mes: number; atendimentosMes: number };
  usuarios: { total: number; equipe: number; profissionais: number; clientes: number };
}

export interface ServicoInput {
  nome: string;
  descricao?: string;
  preco: number;
  duracao_minutos: number;
  ativo?: boolean;
}

export interface ProdutoInput {
  nome: string;
  categoria: CategoriaEstoque;
  quantidade: number;
  quantidade_minima: number;
  preco_unitario: number;
  ativo?: boolean;
}

export interface NovoMembroInput {
  nome: string;
  email: string;
  senha: string;
  telefone?: string;
  cargo: Exclude<Cargo, "cliente">;
}

export interface AtualizarUsuarioInput {
  cargo?: Cargo;
  ativo?: boolean;
}

export interface FiltroAgenda {
  de: string; // ISO
  ate: string; // ISO
  profissionalId?: string;
}
