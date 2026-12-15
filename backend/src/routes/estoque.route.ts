import { Router } from "express"
import { estoqueController } from "../controllers/estoque.controller"
import { ensureAdmin, ensureAuth, ensureEquipe } from "../middleware/autenticacao"

export const estoqueRoutes = Router()

estoqueRoutes.use(ensureAuth, ensureEquipe)

estoqueRoutes.get("/", estoqueController.getAll)
estoqueRoutes.post("/", ensureAdmin, estoqueController.create)
estoqueRoutes.put("/:id", ensureAdmin, estoqueController.update)
estoqueRoutes.patch("/:id", ensureAdmin, estoqueController.update)
estoqueRoutes.delete("/:id", ensureAdmin, estoqueController.delete)
