import { Router } from "express"
import { authController } from "../controllers/autentificacao.controller"

export const authRoutes = Router()

authRoutes.post("/login", authController.login)