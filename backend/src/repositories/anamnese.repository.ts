import { db } from "../database/knex.js"
import { IAnamnese } from "../types/anamnese.js"

export type CriarAnamnese = Omit<IAnamnese, "id" | "criado_em" | "atualizado_em">

class AnamneseRepository {
    async getAll(): Promise<IAnamnese[]> {
        return db<IAnamnese>("fichas_anamnese").select("*").orderBy("criado_em", "desc")
    }

    async getById(id: string): Promise<IAnamnese | undefined> {
        const [ficha] = await db<IAnamnese>("fichas_anamnese").where({ id }).select("*")
        return ficha
    }

    async getByClienteId(cliente_id: string): Promise<IAnamnese[]> {
        return db<IAnamnese>("fichas_anamnese")
            .where({ cliente_id })
            .select("*")
            .orderBy("criado_em", "desc")
    }

    async create(dados: CriarAnamnese): Promise<IAnamnese> {
        const [fichaCriada] = await db<IAnamnese>("fichas_anamnese").insert(dados).returning("*")
        if (!fichaCriada) {
            throw new Error("O banco não retornou ficha de anamnese cadastrada")
        }
        return fichaCriada
    }

    async update(id: string, dados: Partial<CriarAnamnese>): Promise<IAnamnese | undefined> {
        const [fichaAtualizada] = await db<IAnamnese>("fichas_anamnese")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return fichaAtualizada
    }

    async delete(id: string): Promise<IAnamnese | undefined> {
        const [fichaDeletada] = await db<IAnamnese>("fichas_anamnese")
            .where({ id })
            .delete()
            .returning("*")
        return fichaDeletada
    }
}

export const anamneseRepository = new AnamneseRepository()