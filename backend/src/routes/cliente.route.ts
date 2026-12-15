import { Router } from "express"
import { clientesController } from "../controllers/cliente.controller"
import { ensureAuth, ensureEquipe } from "../middleware/autenticacao"

export const clientesRoutes = Router()

clientesRoutes.use(ensureAuth, ensureEquipe)

clientesRoutes.get("/", clientesController.getAll)
clientesRoutes.post("/", clientesController.create)
clientesRoutes.get("/:id", clientesController.getById)
clientesRoutes.patch("/:id", clientesController.update)
clientesRoutes.put("/:id", clientesController.update)
clientesRoutes.delete("/:id", clientesController.delete)
