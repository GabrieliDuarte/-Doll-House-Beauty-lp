import { Request, Response } from "express"
import { anamneseService } from "../services/anamnese.service"
import { responderErro } from "../errors/app-error"

class AnamnesesController {
    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const fichas = await anamneseService.getAll()
            return res.status(200).json(fichas)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar fichas de anamnese")
        }
    }

    async getByCliente(req: Request, res: Response): Promise<Response> {
        try {
            const fichas = await anamneseService.getByClienteId(String(req.params.cliente_id))
            return res.status(200).json(fichas)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar anamneses do cliente")
        }
    }

    async create(req: Request, res: Response): Promise<Response> {
        try {
            const ficha = await anamneseService.create(req.body)
            return res.status(201).json(ficha)
        } catch (error) {
            return responderErro(res, error, "Erro ao criar ficha de anamnese")
        }
    }

    async update(req: Request, res: Response): Promise<Response> {
        try {
            const ficha = await anamneseService.update(String(req.params.id), req.body)
            return res.status(200).json(ficha)
        } catch (error) {
            return responderErro(res, error, "Erro ao atualizar ficha de anamnese")
        }
    }

    async delete(req: Request, res: Response): Promise<Response> {
        try {
            await anamneseService.delete(String(req.params.id))
            return res.status(204).send()
        } catch (error) {
            return responderErro(res, error, "Erro ao deletar ficha de anamnese")
        }
    }
}

export const anamnesesController = new AnamnesesController()
