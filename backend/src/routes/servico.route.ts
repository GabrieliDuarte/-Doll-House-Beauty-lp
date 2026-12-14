import { Router } from "express"
import { servicosController } from "../controllers/servico.controller"
import { ensureAuth } from "../middleware/autenticacao"

export const servicosRoutes = Router()

servicosRoutes.get("/", servicosController.getAll) 
servicosRoutes.post("/", ensureAuth, servicosController.create)
servicosRoutes.put("/:id", ensureAuth, servicosController.update)
servicosRoutes.delete("/:id", ensureAuth, servicosController.delete)