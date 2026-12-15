import { Request, Response } from "express"
import { usuarioService } from "../services/usuario.service"
import { AuthReq } from "../middleware/autenticacao"
import { responderErro } from "../errors/responder-erro"

class UsuariosController {
    async create(req: Request, res: Response): Promise<Response> {
        try {
            const { nome, email, senha, cargo, telefone } = req.body

            if (!nome || !email || !senha) {
                return res.status(400).json({ error: "Nome, e-mail e senha são obrigatórios." })
            }

            const usuario = await usuarioService.create({ nome, email, senha, cargo, telefone })
            return res.status(201).json(usuario)
        } catch (error) {
            return responderErro(res, error, "Erro ao cadastrar usuário")
        }
    }

    // Lista (para usuários logados) das especialistas disponíveis para agendamento
    async getProfissionais(req: Request, res: Response): Promise<Response> {
        try {
            const profissionais = await usuarioService.getProfissionaisAtivos()
            return res.status(200).json(profissionais)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar profissionais")
        }
    }

    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const usuarios = await usuarioService.getAll()
            return res.status(200).json(usuarios)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar usuários")
        }
    }

    // PATCH /usuarios/:id — admin altera perfil, ativo, nome ou telefone
    async update(req: AuthReq, res: Response): Promise<Response> {
        try {
            const { nome, telefone, cargo, ativo } = req.body ?? {}
            const usuario = await usuarioService.update(
                String(req.params.id),
                { nome, telefone, cargo, ativo },
                req.user!.id
            )
            return res.status(200).json(usuario)
        } catch (error) {
            return responderErro(res, error, "Erro ao atualizar usuário")
        }
    }

    async delete(req: AuthReq, res: Response): Promise<Response> {
        try {
            await usuarioService.delete(String(req.params.id), req.user!.id)
            return res.status(204).send()
        } catch (error) {
            return responderErro(res, error, "Erro ao excluir usuário")
        }
    }
}

export const usuariosController = new UsuariosController()
