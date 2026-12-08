import { Request, Response } from "express"
import { authService } from "../services/autenticacao.service"

class AuthController {
    async login(req: Request, res: Response): Promise<Response> {
        try {
            const { email, senha } = req.body

            if (!email || !senha) {
                return res.status(400).json({ error: "E-mail e senha são obrigatórios." })
            }

            const dadosAuth = await authService.login({ email, senha })
            return res.status(200).json(dadosAuth)
        } catch (error: any) {
            return res.status(401).json({ error: error.message || "Erro na autenticação" })
        }
    }
}

export const authController = new AuthController()