import { Request, Response } from "express"
import { comandaService } from "../services/comanda.service"
import { responderErro } from "../errors/app-error"

class ComandasController {
    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const comandas = await comandaService.getAll()
            return res.status(200).json(comandas)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar comandas")
        }
    }

    async create(req: Request, res: Response): Promise<Response> {
        try {
            const comanda = await comandaService.create(req.body)
            return res.status(201).json(comanda)
        } catch (error) {
            return responderErro(res, error, "Erro ao criar comanda")
        }
    }

    async update(req: Request, res: Response): Promise<Response> {
        try {
            const comanda = await comandaService.update(String(req.params.id), req.body)
            return res.status(200).json(comanda)
        } catch (error) {
            return responderErro(res, error, "Erro ao atualizar comanda")
        }
    }

    async delete(req: Request, res: Response): Promise<Response> {
        try {
            await comandaService.delete(String(req.params.id))
            return res.status(204).send()
        } catch (error) {
            return responderErro(res, error, "Erro ao deletar comanda")
        }
    }
}

export const comandasController = new ComandasController()
