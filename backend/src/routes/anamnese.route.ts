import { Router } from "express"
import { anamnesesController } from "../controllers/anamnese.controller"
import { ensureAuth, ensureEquipe } from "../middleware/autenticacao"

export const anamnesesRoutes = Router()

anamnesesRoutes.use(ensureAuth, ensureEquipe)

anamnesesRoutes.get("/", anamnesesController.getAll)
anamnesesRoutes.get("/cliente/:cliente_id", anamnesesController.getByCliente)
anamnesesRoutes.post("/", anamnesesController.create)
anamnesesRoutes.put("/:id", anamnesesController.update)
anamnesesRoutes.delete("/:id", anamnesesController.delete)
