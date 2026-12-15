import { usuarioRepository } from "../repositories/usuario.repository"
import { AppError } from "../errors/app-error"
import { exigirAlgumCampo } from "../utils/campos"
import { garantirEmailLivre, hashSenha, validarSenha } from "./credenciais"
import { AtualizarUsuario, CARGOS_EQUIPE, IUsuario, TipoUsuario, TODOS_CARGOS, UsuarioPublico } from "../types/user"

export interface NovoMembroInput {
    nome: string
    email: string
    senha: string
    cargo?: TipoUsuario
    telefone?: string
}

class UsuarioService {
    async getAll(): Promise<UsuarioPublico[]> {
        return usuarioRepository.getAll()
    }

    async getProfissionaisAtivos(): Promise<Pick<IUsuario, "id" | "nome">[]> {
        return usuarioRepository.getProfissionaisAtivos()
    }

    async create(dados: NovoMembroInput): Promise<UsuarioPublico> {
        const cargo = dados.cargo || "profissional"

        if (!CARGOS_EQUIPE.includes(cargo)) {
            throw new AppError("Cargo inválido. Use: admin, recepcionista ou profissional.")
        }
        validarSenha(dados.senha)
        const email = await garantirEmailLivre(dados.email)

        return usuarioRepository.create({
            nome: String(dados.nome).trim(),
            email,
            senha_hash: await hashSenha(dados.senha),
            cargo,
            telefone: dados.telefone ? String(dados.telefone).trim() || undefined : undefined,
        })
    }

    async update(id: string, body: Record<string, unknown>, adminId: string): Promise<UsuarioPublico> {
        const dados: AtualizarUsuario = {}

        if (body.nome !== undefined) {
            dados.nome = String(body.nome).trim()
            if (!dados.nome) throw new AppError("O nome é obrigatório.")
        }
        if (body.telefone !== undefined) dados.telefone = String(body.telefone).trim()
        if (body.cargo !== undefined) {
            if (!TODOS_CARGOS.includes(body.cargo as TipoUsuario)) {
                throw new AppError("Perfil inválido. Use: cliente, profissional, recepcionista ou admin.")
            }
            dados.cargo = body.cargo as TipoUsuario
        }
        if (body.ativo !== undefined) dados.ativo = Boolean(body.ativo)

        exigirAlgumCampo(dados)

        if (id === adminId && ((dados.cargo && dados.cargo !== "admin") || dados.ativo === false)) {
            throw new AppError("Você não pode remover o seu próprio acesso de administrador.", 403)
        }

        const atualizado = await usuarioRepository.update(id, dados)
        if (!atualizado) throw new AppError("Usuário não encontrado.", 404)
        return atualizado
    }

    async delete(id: string, adminId: string): Promise<void> {
        if (id === adminId) {
            throw new AppError("Você não pode excluir a sua própria conta.", 403)
        }
        if (await usuarioRepository.temVinculos(id)) {
            throw new AppError(
                "Esta pessoa tem atendimentos, comandas ou anamneses no histórico. Inative em vez de excluir.",
                409
            )
        }
        const removido = await usuarioRepository.delete(id)
        if (!removido) throw new AppError("Usuário não encontrado.", 404)
    }
}

export const usuarioService = new UsuarioService()
