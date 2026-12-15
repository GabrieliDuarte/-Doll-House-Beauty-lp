import { Router } from "express"
import { dashboardController } from "../controllers/dashboard.controller"

// Montado em server.ts já com ensureAuth + equipe
export const dashboardRoutes = Router()

dashboardRoutes.get("/resumo", dashboardController.resumo)
