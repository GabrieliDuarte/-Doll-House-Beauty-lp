import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { usuarioRepository } from "../repositories/usuario.repository"
import "dotenv/config"

export interface LoginData {
    email: string
    senha: string
}

export interface LoginResponse {
    token: string
    user: {
        id: string
        nome: string
        email: string
        cargo: string
    }
}

function getJwtKey(): string {
    const key = process.env.JWT_KEY
    if (!key) {
        throw new Error("JWT_KEY não configurado no .env.")
    }
    return key
}

class AuthService {
    async login(dados: LoginData): Promise<LoginResponse> {
        const usuario = await usuarioRepository.getByEmail(dados.email)

        if (!usuario) {
            throw new Error("E-mail ou senha incorretos.")
        }

        const senhaValida = await bcrypt.compare(dados.senha, usuario.senha_hash)

        if (!senhaValida) {
            throw new Error("E-mail ou senha incorretos.")
        }

        const secret = getJwtKey()

        const token = jwt.sign(
            {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                cargo: usuario.cargo,
            },
            secret,
            { expiresIn: "8h" }
        )

        return {
            token,
            user: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                cargo: usuario.cargo,
            },
        }
    }
}

export const authService = new AuthService()