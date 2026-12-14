import { db } from "../database/knex.js"
import { IComanda, StatusComanda } from "../types/comanda.js"

export type CriarComanda = Omit<IComanda, "id" | "criado_em" | "atualizado_em" | "status" | "valor_comissao"> & {
    status?: StatusComanda
    valor_comissao?: number
}

class ComandaRepository {
    async getAll(): Promise<IComanda[]> {
        return db<IComanda>("comandas").select("*").orderBy("criado_em", "desc")
    }

    async getById(id: string): Promise<IComanda | undefined> {
        const [comanda] = await db<IComanda>("comandas").where({ id }).select("*")
        return comanda
    }

    async create(dados: CriarComanda): Promise<IComanda> {
        const payload = {
            ...dados,
            status: dados.status ?? "aberta",
            valor_comissao: dados.valor_comissao ?? 0,
        }
        const [comandaCriada] = await db<IComanda>("comandas").insert(payload).returning("*")
        if (!comandaCriada) {
            throw new Error("O banco não retornou comanda cadastrada")
        }
        return comandaCriada
    }

    async update(id: string, dados: Partial<CriarComanda>): Promise<IComanda | undefined> {
        const [comandaAtualizada] = await db<IComanda>("comandas")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return comandaAtualizada
    }

    async delete(id: string): Promise<IComanda | undefined> {
        const [comandaDeletada] = await db<IComanda>("comandas").where({ id }).delete().returning("*")
        return comandaDeletada
    }
}

export const comandaRepository = new ComandaRepository()