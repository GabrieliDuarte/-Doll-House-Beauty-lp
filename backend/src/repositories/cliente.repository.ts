import { db } from "../database/knex.js"
import { ICliente, ICriarClienteDTO } from "../types/cliente"

class ClienteRepository {
    async getAll(): Promise<ICliente[]> {
        const clientes = await db<ICliente>("clientes").select("*")
        return clientes
    }

    async getById(id: string): Promise<ICliente | undefined> {
        const [cliente] = await db<ICliente>("clientes").where({ id }).select("*")
        return cliente
    }

    async create(dados: ICriarClienteDTO): Promise<ICliente> {
        const [clienteCriado] = await db<ICliente>("clientes").insert(dados).returning("*")
        if (!clienteCriado) {
            throw new Error("O db não retornou cliente cadastrado")
        }
        return clienteCriado
    }

    async update(id: string, dados: Partial<ICriarClienteDTO>): Promise<ICliente | undefined> {
        const [clienteAtualizado] = await db<ICliente>("clientes")
            .where({ id })
            .update({ ...dados, atualizado_em: new Date() })
            .returning("*")
        return clienteAtualizado
    }

    async delete(id: string): Promise<ICliente | undefined> {
        const [clienteDeletado] = await db<ICliente>("clientes").where({ id }).delete().returning("*")
        return clienteDeletado
    }
}

export const clienteRepository = new ClienteRepository()