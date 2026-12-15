import { usuarioRepository, UsuarioPublico } from "../repositories/usuario.repository"
import { garantirEmailLivre, hashSenha, validarSenha } from "./credenciais"
import { CARGOS_EQUIPE, IUsuario, TipoUsuario } from "../types/user"
import { AppError } from "../errors/app-error"

export interface RegistrarUsuarioInput {
    nome: string
    email: string
    senha: string
    cargo?: TipoUsuario
    telefone?: string
}

export interface AtualizarUsuarioInput {
    nome?: string
    telefone?: string
    cargo?: TipoUsuario
    ativo?: boolean
}

const TODOS_CARGOS: TipoUsuario[] = [...CARGOS_EQUIPE, "cliente"]

class UsuarioService {
    // Cadastro de equipe — exclusivo do admin (ver usuario.route.ts).
    // Clientes se cadastram por POST /auth/register.
    async create(dados: RegistrarUsuarioInput): Promise<UsuarioPublico> {
        const cargo = dados.cargo || "profissional"

        if (!CARGOS_EQUIPE.includes(cargo)) {
            throw new AppError("Cargo inválido. Use: admin, recepcionista ou profissional.")
        }
        validarSenha(dados.senha)
        const email = await garantirEmailLivre(dados.email)
        const senha_hash = await hashSenha(dados.senha)

        return usuarioRepository.create({
            nome: dados.nome.trim(),
            email,
            senha_hash,
            cargo,
            telefone: dados.telefone?.trim() || undefined,
        })
    }

    async getProfissionaisAtivos(): Promise<Pick<IUsuario, "id" | "nome">[]> {
        return usuarioRepository.getProfissionaisAtivos()
    }

    async getAll(): Promise<UsuarioPublico[]> {
        return usuarioRepository.getAll()
    }

    async update(id: string, dados: AtualizarUsuarioInput, adminId: string): Promise<UsuarioPublico> {
        const alteracoes: Partial<Pick<IUsuario, "nome" | "telefone" | "cargo" | "ativo">> = {}

        if (dados.nome !== undefined) {
            if (!String(dados.nome).trim()) throw new AppError("O nome é obrigatório.")
            alteracoes.nome = String(dados.nome).trim()
        }
        if (dados.telefone !== undefined) alteracoes.telefone = String(dados.telefone).trim()
        if (dados.cargo !== undefined) {
            if (!TODOS_CARGOS.includes(dados.cargo)) {
                throw new AppError("Perfil inválido. Use: cliente, profissional, recepcionista ou admin.")
            }
            alteracoes.cargo = dados.cargo
        }
        if (dados.ativo !== undefined) alteracoes.ativo = Boolean(dados.ativo)

        if (Object.keys(alteracoes).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar.")
        }

        // O admin não pode se trancar fora do sistema
        if (id === adminId && ((alteracoes.cargo && alteracoes.cargo !== "admin") || alteracoes.ativo === false)) {
            throw new AppError("Você não pode remover o seu próprio acesso de administrador.", 403)
        }

        const atualizado = await usuarioRepository.update(id, alteracoes)
        if (!atualizado) {
            throw new AppError("Usuário não encontrado.", 404)
        }
        return atualizado
    }

    async delete(id: string, adminId: string): Promise<void> {
        if (id === adminId) {
            throw new AppError("Você não pode excluir a sua própria conta.", 403)
        }

        // Agendamentos, comandas e anamneses seriam apagados em cascata
        if (await usuarioRepository.temVinculos(id)) {
            throw new AppError(
                "Esta pessoa tem atendimentos, comandas ou anamneses no histórico. Inative em vez de excluir.",
                409
            )
        }

        const removido = await usuarioRepository.delete(id)
        if (!removido) {
            throw new AppError("Usuário não encontrado.", 404)
        }
    }
}

export const usuarioService = new UsuarioService()
