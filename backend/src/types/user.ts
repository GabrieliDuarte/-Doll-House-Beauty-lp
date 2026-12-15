export type TipoUsuario = "admin" | "recepcionista" | "profissional" | "cliente"

export const CARGOS_EQUIPE: TipoUsuario[] = ["admin", "recepcionista", "profissional"]
export const TODOS_CARGOS: TipoUsuario[] = [...CARGOS_EQUIPE, "cliente"]

export interface IUsuario {
    id: string
    nome: string
    email: string
    senha_hash: string
    cargo: TipoUsuario
    telefone?: string
    ativo: boolean
    criado_em: Date
    atualizado_em: Date
}

export type UsuarioPublico = Omit<IUsuario, "senha_hash">

export interface ICriarUsuarioDTO {
    nome: string
    email: string
    senha_hash: string
    cargo: TipoUsuario
    telefone?: string
}

export type AtualizarUsuario = Partial<Pick<IUsuario, "nome" | "telefone" | "cargo" | "ativo">>
