import { Router } from "express"
import { dashboardController } from "../controllers/dashboard.controller"
import { ensureAuth, ensureEquipe } from "../middleware/autenticacao"

export const dashboardRoutes = Router()

dashboardRoutes.use(ensureAuth, ensureEquipe)

dashboardRoutes.get("/resumo", dashboardController.resumo)
