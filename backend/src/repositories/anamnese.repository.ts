import { db } from "../database/knex"
import { CriarAnamnese, IAnamnese } from "../types/anamnese"

class AnamneseRepository {
    async getAll(): Promise<IAnamnese[]> {
        return db<IAnamnese>("fichas_anamnese").select("*").orderBy("criado_em", "desc")
    }

    async getByClienteId(cliente_id: string): Promise<IAnamnese[]> {
        return db<IAnamnese>("fichas_anamnese").where({ cliente_id }).select("*").orderBy("criado_em", "desc")
    }

    async create(dados: CriarAnamnese): Promise<IAnamnese> {
        const [criada] = await db<IAnamnese>("fichas_anamnese").insert(dados).returning("*")
        return criada
    }

    async update(id: string, dados: Partial<CriarAnamnese>): Promise<IAnamnese | undefined> {
        const [atualizada] = await db<IAnamnese>("fichas_anamnese")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return atualizada
    }

    async delete(id: string): Promise<IAnamnese | undefined> {
        const [deletada] = await db<IAnamnese>("fichas_anamnese").where({ id }).delete().returning("*")
        return deletada
    }
}

export const anamneseRepository = new AnamneseRepository()
