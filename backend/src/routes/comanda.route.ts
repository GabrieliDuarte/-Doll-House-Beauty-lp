import { Router } from "express"
import { comandasController } from "../controllers/comanda.controller"
import { ensureAuth } from "../middleware/autenticacao"

export const comandasRoutes = Router()

comandasRoutes.get("/", ensureAuth, comandasController.getAll)
comandasRoutes.post("/", ensureAuth, comandasController.create)
comandasRoutes.put("/:id", ensureAuth, comandasController.update)
comandasRoutes.delete("/:id", ensureAuth, comandasController.delete)