import { db } from "../database/knex"
import { ICliente, ICriarClienteDTO } from "../types/cliente"

class ClienteRepository {
    async getAll(): Promise<ICliente[]> {
        return db<ICliente>("clientes").select("*").orderBy("nome", "asc")
    }

    async getById(id: string): Promise<ICliente | undefined> {
        return db<ICliente>("clientes").where({ id }).first()
    }

    async create(dados: ICriarClienteDTO): Promise<ICliente> {
        const [criado] = await db<ICliente>("clientes").insert(dados).returning("*")
        return criado
    }

    async update(id: string, dados: Partial<ICriarClienteDTO>): Promise<ICliente | undefined> {
        const [atualizado] = await db<ICliente>("clientes")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return atualizado
    }

    async delete(id: string): Promise<ICliente | undefined> {
        const [deletado] = await db<ICliente>("clientes").where({ id }).delete().returning("*")
        return deletado
    }
}

export const clienteRepository = new ClienteRepository()
