import { Router } from "express"
import { estoqueController } from "../controllers/estoque.controller"
import { ensureRole } from "../middleware/autenticacao"

// Montado em server.ts já com ensureAuth + equipe
export const estoqueRoutes = Router()

estoqueRoutes.get("/", estoqueController.getAll)
estoqueRoutes.post("/", ensureRole("admin"), estoqueController.create)
estoqueRoutes.put("/:id", ensureRole("admin"), estoqueController.update)
estoqueRoutes.patch("/:id", ensureRole("admin"), estoqueController.update)
estoqueRoutes.delete("/:id", ensureRole("admin"), estoqueController.delete)
