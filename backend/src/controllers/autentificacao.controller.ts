import { Request, Response } from "express"
import { authService } from "../services/autenticacao.service"
import { responderErro } from "../errors/responder-erro"

class AuthController {
    async login(req: Request, res: Response): Promise<Response> {
        try {
            const { email, senha } = req.body

            if (!email || !senha) {
                return res.status(400).json({ error: "E-mail e senha são obrigatórios." })
            }

            const dadosAuth = await authService.login({ email, senha })
            return res.status(200).json(dadosAuth)
        } catch (error) {
            return responderErro(res, error, "Erro na autenticação")
        }
    }

    // Cadastro público de clientes (o campo "cargo" do body é ignorado)
    async register(req: Request, res: Response): Promise<Response> {
        try {
            const { nome, email, telefone, senha } = req.body

            if (!nome || !email || !telefone || !senha) {
                return res.status(400).json({ error: "Nome, e-mail, telefone e senha são obrigatórios." })
            }

            const dadosAuth = await authService.registrarCliente({ nome, email, telefone, senha })
            return res.status(201).json(dadosAuth)
        } catch (error) {
            return responderErro(res, error, "Erro ao criar sua conta")
        }
    }
}

export const authController = new AuthController()
