import { Router } from "express"
import { agendamentosController } from "../controllers/agendamento.controller"
import { ensureAuth, ensureRole } from "../middleware/autenticacao"
import { CARGOS_EQUIPE } from "../types/user"

export const agendamentosRoutes = Router()

agendamentosRoutes.use(ensureAuth)

// Qualquer usuário logado
agendamentosRoutes.get("/disponibilidade", agendamentosController.disponibilidade)
agendamentosRoutes.post("/", agendamentosController.create) // cliente agenda para si; equipe informa cliente_id
agendamentosRoutes.patch("/:id/cancelar", agendamentosController.cancelar) // cliente só cancela os próprios

// Cliente
agendamentosRoutes.get("/meus", ensureRole("cliente"), agendamentosController.meus)

// Equipe
agendamentosRoutes.get("/", ensureRole(...CARGOS_EQUIPE), agendamentosController.getAll)
agendamentosRoutes.patch("/:id/concluir", ensureRole(...CARGOS_EQUIPE), agendamentosController.concluir)
agendamentosRoutes.put("/:id", ensureRole(...CARGOS_EQUIPE), agendamentosController.update)
agendamentosRoutes.delete("/:id", ensureRole(...CARGOS_EQUIPE), agendamentosController.delete)
