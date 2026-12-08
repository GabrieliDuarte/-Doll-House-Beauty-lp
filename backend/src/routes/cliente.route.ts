import { Router } from "express"
import { clientesController } from "../controllers/cliente.controller"

export const clientesRouter = Router()

clientesRouter.get("/", clientesController.getAll)
clientesRouter.post("/", clientesController.create)
clientesRouter.get("/:id", clientesController.getById)
clientesRouter.patch("/:id", clientesController.update)
clientesRouter.put("/:id", clientesController.update)
clientesRouter.delete("/:id", clientesController.delete)