import { db } from "../database/knex"
import { CriarServico, IServico } from "../types/servico"

class ServicoRepository {
    async getAll(): Promise<IServico[]> {
        return db<IServico>("servicos").select("*").orderBy("nome", "asc")
    }

    async create(dados: CriarServico): Promise<IServico> {
        const [criado] = await db<IServico>("servicos").insert(dados).returning("*")
        return criado
    }

    async update(id: string, dados: Partial<CriarServico>): Promise<IServico | undefined> {
        const [atualizado] = await db<IServico>("servicos")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return atualizado
    }

    async estaEmUso(id: string): Promise<boolean> {
        const usos = await Promise.all([
            db("agendamento_servicos").where({ servico_id: id }).first("servico_id"),
            db("agendamentos").where({ servico_id: id }).first("id"),
        ])
        return usos.some(Boolean)
    }

    async delete(id: string): Promise<IServico | undefined> {
        const [deletado] = await db<IServico>("servicos").where({ id }).delete().returning("*")
        return deletado
    }
}

export const servicoRepository = new ServicoRepository()
