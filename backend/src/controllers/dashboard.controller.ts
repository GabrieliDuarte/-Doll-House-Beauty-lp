import { Request, Response } from "express"
import { dashboardService } from "../services/dashboard.service"
import { responderErro } from "../errors/responder-erro"

class DashboardController {
    async resumo(req: Request, res: Response): Promise<Response> {
        try {
            return res.status(200).json(await dashboardService.resumo())
        } catch (error) {
            return responderErro(res, error, "Erro ao carregar métricas do painel")
        }
    }
}

export const dashboardController = new DashboardController()
