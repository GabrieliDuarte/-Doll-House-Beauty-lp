import { Router } from "express"
import { authController } from "../controllers/autentificacao.controller"

export const authRoutes = Router()

authRoutes.post("/login", authController.login)
authRoutes.post("/register", authController.register) // Cadastro público (somente perfil cliente)
