import { Router } from "express"
import { usuariosController } from "../controllers/usuario.controller"
import { ensureAuth } from "../middleware/autenticacao"

export const usuariosRoutes = Router()

usuariosRoutes.post("/", usuariosController.create) // Rota pública para cadastro inicial
usuariosRoutes.get("/", ensureAuth, usuariosController.getAll) // Rota protegida por token