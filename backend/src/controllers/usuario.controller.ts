import { Request, Response } from "express"
import { usuarioService } from "../services/usuario.service"

class UsuariosController {
    async create(req: Request, res: Response): Promise<Response> {
        try {
            const { nome, email, senha, cargo, telefone } = req.body

            if (!nome || !email || !senha) {
                return res.status(400).json({ error: "Nome, e-mail e senha são obrigatórios." })
            }

            const usuario = await usuarioService.create({ nome, email, senha, cargo, telefone })
            return res.status(201).json(usuario)
        } catch (error: any) {
            if (error.message === "Este e-mail já está cadastrado.") {
                return res.status(400).json({ error: error.message })
            }
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar usuário" })
        }
    }

    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const usuarios = await usuarioService.getAll()
            return res.status(200).json(usuarios)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar usuários" })
        }
    }
}

export const usuariosController = new UsuariosController()