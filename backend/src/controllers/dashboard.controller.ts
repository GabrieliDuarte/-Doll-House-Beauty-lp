import { Request, Response } from "express"
import { dashboardService } from "../services/dashboard.service"
import { responderErro } from "../errors/app-error"

class DashboardController {
    async resumo(req: Request, res: Response): Promise<Response> {
        try {
            const resumo = await dashboardService.resumo()
            return res.status(200).json(resumo)
        } catch (error) {
            return responderErro(res, error, "Erro ao carregar métricas do painel")
        }
    }
}

export const dashboardController = new DashboardController()
