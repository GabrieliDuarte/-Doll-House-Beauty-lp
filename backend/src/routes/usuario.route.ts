import { Router } from "express"
import { usuariosController } from "../controllers/usuario.controller"
import { ensureAdmin, ensureAuth, ensureEquipe } from "../middleware/autenticacao"

export const usuariosRoutes = Router()

usuariosRoutes.use(ensureAuth)

usuariosRoutes.get("/profissionais", usuariosController.getProfissionais)
usuariosRoutes.get("/", ensureEquipe, usuariosController.getAll)
usuariosRoutes.post("/", ensureAdmin, usuariosController.create)
usuariosRoutes.patch("/:id", ensureAdmin, usuariosController.update)
usuariosRoutes.delete("/:id", ensureAdmin, usuariosController.delete)
