import { clienteRepository } from "../repositories/cliente.repository.js"
import { ICliente, ICriarClienteDTO } from "../types/cliente.js"

class ClienteService {
    async create(dados: ICriarClienteDTO): Promise<ICliente> {
        return clienteRepository.create(dados)
    }

    async getAll(): Promise<ICliente[]> {
        return clienteRepository.getAll()
    }

    async getById(id: string): Promise<ICliente> {
        const cliente = await clienteRepository.getById(id)
        if (!cliente) {
            throw new Error("Cliente não encontrado")
        }
        return cliente
    }

    async update(id: string, dados: Partial<ICriarClienteDTO>): Promise<ICliente> {
        const cliente = await clienteRepository.update(id, dados)
        if (!cliente) {
            throw new Error("Cliente não encontrado")
        }
        return cliente
    }

    async delete(id: string): Promise<ICliente> {
        const cliente = await clienteRepository.delete(id)
        if (!cliente) {
            throw new Error("Cliente não encontrado")
        }
        return cliente
    }
}

export const clienteService = new ClienteService()