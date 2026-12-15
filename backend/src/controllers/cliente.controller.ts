import { Request, Response } from "express"
import { clienteService } from "../services/cliente.service"
import { responderErro } from "../errors/app-error"

class ClientesController {
    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const clientes = await clienteService.getAll()
            return res.status(200).json(clientes)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar clientes")
        }
    }

    async getById(req: Request, res: Response): Promise<Response> {
        try {
            const cliente = await clienteService.getById(String(req.params.id))
            return res.status(200).json(cliente)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar cliente")
        }
    }

    async create(req: Request, res: Response): Promise<Response> {
        try {
            const cliente = await clienteService.create(req.body)
            return res.status(201).json(cliente)
        } catch (error) {
            return responderErro(res, error, "Erro ao cadastrar cliente")
        }
    }

    async update(req: Request, res: Response): Promise<Response> {
        try {
            const cliente = await clienteService.update(String(req.params.id), req.body)
            return res.status(200).json(cliente)
        } catch (error) {
            return responderErro(res, error, "Erro ao atualizar cliente")
        }
    }

    async delete(req: Request, res: Response): Promise<Response> {
        try {
            const cliente = await clienteService.delete(String(req.params.id))
            return res.status(200).json(cliente)
        } catch (error) {
            return responderErro(res, error, "Erro ao deletar cliente")
        }
    }
}

export const clientesController = new ClientesController()
