import { Request, Response } from "express"
import { estoqueService } from "../services/estoque.service"
import { responderErro } from "../errors/app-error"

class EstoqueController {
    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const itens = await estoqueService.getAll()
            return res.status(200).json(itens)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar itens do estoque")
        }
    }

    async create(req: Request, res: Response): Promise<Response> {
        try {
            const item = await estoqueService.create(req.body ?? {})
            return res.status(201).json(item)
        } catch (error) {
            return responderErro(res, error, "Erro ao cadastrar item no estoque")
        }
    }

    async update(req: Request, res: Response): Promise<Response> {
        try {
            const item = await estoqueService.update(String(req.params.id), req.body ?? {})
            return res.status(200).json(item)
        } catch (error) {
            return responderErro(res, error, "Erro ao atualizar item do estoque")
        }
    }

    async delete(req: Request, res: Response): Promise<Response> {
        try {
            await estoqueService.delete(String(req.params.id))
            return res.status(204).send()
        } catch (error) {
            return responderErro(res, error, "Erro ao remover item do estoque")
        }
    }
}

export const estoqueController = new EstoqueController()
