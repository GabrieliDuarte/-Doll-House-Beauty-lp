import { db } from "../database/knex"
import { CriarComanda, IComanda } from "../types/comanda"

class ComandaRepository {
    async getAll(): Promise<IComanda[]> {
        return db<IComanda>("comandas").select("*").orderBy("criado_em", "desc")
    }

    async create(dados: CriarComanda): Promise<IComanda> {
        const [criada] = await db<IComanda>("comandas")
            .insert({ ...dados, status: dados.status ?? "aberta", valor_comissao: dados.valor_comissao ?? 0 })
            .returning("*")
        return criada
    }

    async update(id: string, dados: Partial<CriarComanda>): Promise<IComanda | undefined> {
        const [atualizada] = await db<IComanda>("comandas")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return atualizada
    }

    async delete(id: string): Promise<IComanda | undefined> {
        const [deletada] = await db<IComanda>("comandas").where({ id }).delete().returning("*")
        return deletada
    }
}

export const comandaRepository = new ComandaRepository()
