import { db } from "../database/knex.js"
import {
    IItemEstoque,
    CreateEstoqueRepoDTO,
    UpdateEstoqueRepoDTO,
} from "../types/estoque.js"

class EstoqueRepository {
    async getAll(): Promise<IItemEstoque[]> {
        return db<IItemEstoque>("estoque").select("*").orderBy("nome", "asc")
    }

    async getById(id: string): Promise<IItemEstoque | undefined> {
        const [item] = await db<IItemEstoque>("estoque").where({ id }).select("*")
        return item
    }

    async create(dados: CreateEstoqueRepoDTO): Promise<IItemEstoque> {
        const payload = {
            ...dados,
            quantidade: dados.quantidade ?? 0,
            quantidade_minima: dados.quantidade_minima ?? 1,
        }
        const [itemCriado] = await db<IItemEstoque>("estoque").insert(payload).returning("*")
        if (!itemCriado) {
            throw new Error("O banco não retornou item de estoque cadastrado")
        }
        return itemCriado
    }

    async update(id: string, dados: UpdateEstoqueRepoDTO): Promise<IItemEstoque | undefined> {
        const [itemAtualizado] = await db<IItemEstoque>("estoque")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return itemAtualizado
    }

    async delete(id: string): Promise<IItemEstoque | undefined> {
        const [itemDeletado] = await db<IItemEstoque>("estoque").where({ id }).delete().returning("*")
        return itemDeletado
    }
}

export const estoqueRepository = new EstoqueRepository()