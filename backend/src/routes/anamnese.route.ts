import { Router } from "express"
import { anamnesesController } from "../controllers/anamnese.controller"

export const anamnesesRoutes = Router()
// Montado em server.ts já com ensureAuth + equipe

anamnesesRoutes.get("/", anamnesesController.getAll)
anamnesesRoutes.get("/cliente/:cliente_id", anamnesesController.getByCliente)
anamnesesRoutes.post("/", anamnesesController.create)
anamnesesRoutes.put("/:id", anamnesesController.update)
anamnesesRoutes.delete("/:id", anamnesesController.delete)