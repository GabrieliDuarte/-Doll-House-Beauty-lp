import { Router } from "express"
import { agendamentosController } from "../controllers/agendamento.controller"
import { ensureAuth, ensureCliente, ensureEquipe } from "../middleware/autenticacao"

export const agendamentosRoutes = Router()

agendamentosRoutes.use(ensureAuth)

agendamentosRoutes.get("/disponibilidade", agendamentosController.disponibilidade)
agendamentosRoutes.post("/", agendamentosController.create)
agendamentosRoutes.patch("/:id/cancelar", agendamentosController.cancelar)

agendamentosRoutes.get("/meus", ensureCliente, agendamentosController.meus)

agendamentosRoutes.get("/", ensureEquipe, agendamentosController.getAll)
agendamentosRoutes.patch("/:id/concluir", ensureEquipe, agendamentosController.concluir)
agendamentosRoutes.put("/:id", ensureEquipe, agendamentosController.update)
agendamentosRoutes.delete("/:id", ensureEquipe, agendamentosController.delete)
