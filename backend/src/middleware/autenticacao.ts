import { NextFunction, Request, Response } from "express"
import "dotenv/config"
import jwt from "jsonwebtoken"

export interface JwtPayLoad {
  id: string
  nome: string
  email: string
}

export interface AuthReq extends Request {
  user?: JwtPayLoad
}

export const ensureAuth = (
  request: AuthReq,
  response: Response,
  next: NextFunction
) => {
  const authHeader = request.headers.authorization

  if (!authHeader) {
    return response.status(401).json({ message: "Não foi provido autorização" })
  }

  const [, token] = authHeader.split(" ")

  if (!token) {
    return response.status(401).json({ message: "Formato de token inválido" })
  }

  const JWT_KEY = process.env.JWT_KEY

  if (!JWT_KEY) {
    return response.status(500).json({ message: "Chave JWT não configurada no servidor" })
  }

  try {
    const decoded = jwt.verify(token, JWT_KEY) as JwtPayLoad

    request.user = decoded

    return next()
  } catch (error) {
    return response.status(401).json({ message: "JWT inválido ou expirado" })
  }
}