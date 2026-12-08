import { Request, Response } from "express"
import { ICliente, ICriarClienteDTO } from "../types/cliente"
import { clienteService } from "../services/cliente.service"

class ClientesController {
    async getAll(req: Request, res: Response<ICliente[] | { error: string }>): Promise<Response> {
        try {
            const clientes = await clienteService.getAll()
            return res.status(200).json(clientes)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar clientes" })
        }
    }

    async create(req: Request<{}, {}, ICriarClienteDTO>, res: Response<ICliente | { error: string }>): Promise<Response> {
        try {
            const cliente = await clienteService.create(req.body)
            return res.status(201).json(cliente)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar cliente" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<ICliente | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const cliente = await clienteService.getById(id)
            return res.status(200).json(cliente)
        } catch (error: any) {
            if (error.message === "Cliente não encontrado") {
                return res.status(404).json({ error: error.message })
            }
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar cliente" })
        }
    }

    async update(req: Request<{ id: string }, {}, Partial<ICriarClienteDTO>>, res: Response<ICliente | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const cliente = await clienteService.update(id, req.body)
            return res.status(200).json(cliente)
        } catch (error: any) {
            if (error.message === "Cliente não encontrado") {
                return res.status(404).json({ error: error.message })
            }
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar cliente" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<ICliente | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const clienteDeletado = await clienteService.delete(id)
            return res.status(200).json(clienteDeletado)
        } catch (error: any) {
            if (error.message === "Cliente não encontrado") {
                return res.status(404).json({ error: error.message })
            }
            console.error(error)
            return res.status(500).json({ error: "Erro ao deletar cliente" })
        }
    }
}

export const clientesController = new ClientesController()