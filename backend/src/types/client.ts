export interface ICliente {
  id: string;
  nome: string;
  email?: string;
  telefone: string;
  data_nascimento?: string;
  criado_em: Date;
  atualizado_em: Date;
}

export interface ICriarClienteDTO {
  nome: string;
  email?: string;
  telefone: string;
  data_nascimento?: string;
}