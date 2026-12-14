import { Router } from "express"
import { estoqueController } from "../controllers/estoque.controller"
import { ensureAuth } from "../middleware/autenticacao"

export const estoqueRoutes = Router()

estoqueRoutes.get("/", ensureAuth, estoqueController.getAll)
estoqueRoutes.post("/", ensureAuth, estoqueController.create)
estoqueRoutes.put("/:id", ensureAuth, estoqueController.update)
estoqueRoutes.delete("/:id", ensureAuth, estoqueController.delete)