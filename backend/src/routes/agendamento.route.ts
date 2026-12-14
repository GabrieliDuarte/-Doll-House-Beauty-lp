import { Router } from "express"
import { agendamentosController } from "../controllers/agendamento.controller"
import { ensureAuth } from "../middleware/autenticacao"

export const agendamentosRoutes = Router()

agendamentosRoutes.get("/", ensureAuth, agendamentosController.getAll)
agendamentosRoutes.post("/", ensureAuth, agendamentosController.create)
agendamentosRoutes.put("/:id", ensureAuth, agendamentosController.update)
agendamentosRoutes.delete("/:id", ensureAuth, agendamentosController.delete)