import { Router } from "express"
import { usuariosController } from "../controllers/usuario.controller"
import { ensureAuth, ensureRole, somenteAdmin } from "../middleware/autenticacao"
import { CARGOS_EQUIPE } from "../types/user"

export const usuariosRoutes = Router()

usuariosRoutes.get("/profissionais", ensureAuth, usuariosController.getProfissionais) // qualquer usuário logado
usuariosRoutes.get("/", ensureAuth, ensureRole(...CARGOS_EQUIPE), usuariosController.getAll)

// Gestão de usuários: somente admin. (Clientes se cadastram por POST /auth/register)
usuariosRoutes.post("/", ...somenteAdmin, usuariosController.create)
usuariosRoutes.patch("/:id", ...somenteAdmin, usuariosController.update)
usuariosRoutes.delete("/:id", ...somenteAdmin, usuariosController.delete)
