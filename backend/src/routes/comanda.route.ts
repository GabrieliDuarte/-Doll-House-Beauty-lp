import { Router } from "express"
import { comandasController } from "../controllers/comanda.controller"

export const comandasRoutes = Router()
// Montado em server.ts já com ensureAuth + equipe

comandasRoutes.get("/", comandasController.getAll)
comandasRoutes.post("/", comandasController.create)
comandasRoutes.put("/:id", comandasController.update)
comandasRoutes.delete("/:id", comandasController.delete)