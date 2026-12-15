export type TipoUsuario = 'admin' | 'recepcionista' | 'profissional' | 'cliente';

// Perfis da equipe interna (acessam o painel /dashboard)
export const CARGOS_EQUIPE: TipoUsuario[] = ['admin', 'recepcionista', 'profissional'];

export interface IUsuario { //I de interface
  id: string;
  nome: string;
  email: string;
  senha_hash: string;
  cargo: TipoUsuario;
  telefone?: string;
  ativo: boolean;
  criado_em: Date;
  atualizado_em: Date;
}

export interface ICriarUsuarioDTO { //funciona como um molde exclusivo para a entrada de dados.
  nome: string;
  email: string;
  senha_hash: string;
  cargo: TipoUsuario;
  telefone?: string;
}

//Para criar um usuario novo, eu só preciso receber estes campos específicos e nada mais".
//DTO é um padrão de projeto (Design Pattern) cujo objetivo único é definir a estrutura 
//de dados que será transportada entre diferentes camadas ou sistemas
