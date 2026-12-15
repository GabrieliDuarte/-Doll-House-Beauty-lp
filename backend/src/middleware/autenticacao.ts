import { NextFunction, Request, Response } from "express"
import "dotenv/config"
import jwt from "jsonwebtoken"
import { db } from "../database/knex"
import { CARGOS_EQUIPE, TipoUsuario } from "../types/user"

export interface JwtPayLoad {
    id: string
    nome: string
    email: string
    cargo: TipoUsuario
}

export interface AuthReq extends Request {
    user?: JwtPayLoad
}

export const ensureAuth = async (request: AuthReq, response: Response, next: NextFunction) => {
    const authHeader = request.headers.authorization

    if (!authHeader) {
        return response.status(401).json({ error: "Não foi provido autorização" })
    }

    const [, token] = authHeader.split(" ")

    if (!token) {
        return response.status(401).json({ error: "Formato de token inválido" })
    }

    const JWT_KEY = process.env.JWT_KEY

    if (!JWT_KEY) {
        return response.status(500).json({ error: "Chave JWT não configurada no servidor" })
    }

    let decoded: JwtPayLoad
    try {
        decoded = jwt.verify(token, JWT_KEY) as JwtPayLoad
    } catch {
        return response.status(401).json({ error: "JWT inválido ou expirado" })
    }

    const usuario = await db("usuarios").where({ id: decoded.id }).first("id", "nome", "email", "cargo", "ativo")

    if (!usuario || usuario.ativo === false) {
        return response.status(401).json({ error: "Sessão encerrada: usuário inativo ou removido" })
    }

    request.user = { id: usuario.id, nome: usuario.nome, email: usuario.email, cargo: usuario.cargo }
    return next()
}

export const ensureRole = (...cargosPermitidos: TipoUsuario[]) => {
    return (request: AuthReq, response: Response, next: NextFunction) => {
        const cargo = request.user?.cargo

        if (!cargo || !cargosPermitidos.includes(cargo)) {
            return response.status(403).json({ error: "Seu perfil não tem permissão para esta ação" })
        }

        return next()
    }
}

export const ensureAdmin = ensureRole("admin")
export const ensureEquipe = ensureRole(...CARGOS_EQUIPE)
export const ensureCliente = ensureRole("cliente")
