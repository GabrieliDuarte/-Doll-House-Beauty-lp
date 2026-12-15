import { Request, Response } from "express"
import { servicoService } from "../services/servico.service"
import { responderErro } from "../errors/app-error"

class ServicosController {
    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const servicos = await servicoService.getAll()
            return res.status(200).json(servicos)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar serviços")
        }
    }

    async create(req: Request, res: Response): Promise<Response> {
        try {
            const servico = await servicoService.create(req.body ?? {})
            return res.status(201).json(servico)
        } catch (error) {
            return responderErro(res, error, "Erro ao cadastrar serviço")
        }
    }

    async update(req: Request, res: Response): Promise<Response> {
        try {
            const servico = await servicoService.update(String(req.params.id), req.body ?? {})
            return res.status(200).json(servico)
        } catch (error) {
            return responderErro(res, error, "Erro ao atualizar serviço")
        }
    }

    async delete(req: Request, res: Response): Promise<Response> {
        try {
            await servicoService.delete(String(req.params.id))
            return res.status(204).send()
        } catch (error) {
            return responderErro(res, error, "Erro ao deletar serviço")
        }
    }
}

export const servicosController = new ServicosController()
