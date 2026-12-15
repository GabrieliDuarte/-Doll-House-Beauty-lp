import { Router } from "express"
import { comandasController } from "../controllers/comanda.controller"
import { ensureAuth, ensureEquipe } from "../middleware/autenticacao"

export const comandasRoutes = Router()

comandasRoutes.use(ensureAuth, ensureEquipe)

comandasRoutes.get("/", comandasController.getAll)
comandasRoutes.post("/", comandasController.create)
comandasRoutes.put("/:id", comandasController.update)
comandasRoutes.delete("/:id", comandasController.delete)
