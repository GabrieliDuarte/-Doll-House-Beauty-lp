import { Router } from "express"
import { servicosController } from "../controllers/servico.controller"
import { ensureAdmin, ensureAuth } from "../middleware/autenticacao"

export const servicosRoutes = Router()

servicosRoutes.get("/", servicosController.getAll)
servicosRoutes.post("/", ensureAuth, ensureAdmin, servicosController.create)
servicosRoutes.put("/:id", ensureAuth, ensureAdmin, servicosController.update)
servicosRoutes.patch("/:id", ensureAuth, ensureAdmin, servicosController.update)
servicosRoutes.delete("/:id", ensureAuth, ensureAdmin, servicosController.delete)
