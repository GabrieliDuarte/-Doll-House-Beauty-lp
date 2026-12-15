import { db } from "../database/knex"
import { CriarItemEstoque, IItemEstoque } from "../types/estoque"

class EstoqueRepository {
    async getAll(): Promise<IItemEstoque[]> {
        return db<IItemEstoque>("estoque").select("*").orderBy("nome", "asc")
    }

    async create(dados: CriarItemEstoque): Promise<IItemEstoque> {
        const [criado] = await db<IItemEstoque>("estoque")
            .insert({ ...dados, quantidade: dados.quantidade ?? 0, quantidade_minima: dados.quantidade_minima ?? 1 })
            .returning("*")
        return criado
    }

    async update(id: string, dados: Partial<CriarItemEstoque>): Promise<IItemEstoque | undefined> {
        const [atualizado] = await db<IItemEstoque>("estoque")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return atualizado
    }

    async delete(id: string): Promise<IItemEstoque | undefined> {
        const [deletado] = await db<IItemEstoque>("estoque").where({ id }).delete().returning("*")
        return deletado
    }
}

export const estoqueRepository = new EstoqueRepository()
