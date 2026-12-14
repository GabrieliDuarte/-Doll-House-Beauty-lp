import { Router } from "express"
import { anamnesesController } from "../controllers/anamnese.controller"
import { ensureAuth } from "../middleware/autenticacao"

export const anamnesesRoutes = Router()

anamnesesRoutes.get("/", ensureAuth, anamnesesController.getAll)
anamnesesRoutes.get("/cliente/:cliente_id", ensureAuth, anamnesesController.getByCliente)
anamnesesRoutes.post("/", ensureAuth, anamnesesController.create)
anamnesesRoutes.put("/:id", ensureAuth, anamnesesController.update)
anamnesesRoutes.delete("/:id", ensureAuth, anamnesesController.delete)