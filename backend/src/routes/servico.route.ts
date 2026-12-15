import { Router } from "express"
import { servicosController } from "../controllers/servico.controller"
import { somenteAdmin } from "../middleware/autenticacao"

export const servicosRoutes = Router()

servicosRoutes.get("/", servicosController.getAll) 
servicosRoutes.post("/", ...somenteAdmin, servicosController.create)
servicosRoutes.put("/:id", ...somenteAdmin, servicosController.update)
servicosRoutes.patch("/:id", ...somenteAdmin, servicosController.update)
servicosRoutes.delete("/:id", ...somenteAdmin, servicosController.delete)
