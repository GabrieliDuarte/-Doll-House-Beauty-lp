import { db } from "../database/knex.js"
import { IServico } from "../types/servico.js"

export type CriarServico = Omit<IServico, "id" | "criado_em" | "atualizado_em" | "ativo"> & { ativo?: boolean }

class ServicoRepository {
    async getAll(): Promise<IServico[]> {
        return db<IServico>("servicos").select("*").orderBy("nome", "asc")
    }

    async getById(id: string): Promise<IServico | undefined> {
        const [servico] = await db<IServico>("servicos").where({ id }).select("*")
        return servico
    }

    async create(dados: CriarServico): Promise<IServico> {
        const [servicoCriado] = await db<IServico>("servicos").insert(dados).returning("*")
        if (!servicoCriado) {
            throw new Error("O banco não retornou serviço cadastrado")
        }
        return servicoCriado
    }

    async update(id: string, dados: Partial<CriarServico>): Promise<IServico | undefined> {
        const [servicoAtualizado] = await db<IServico>("servicos")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return servicoAtualizado
    }

    async delete(id: string): Promise<IServico | undefined> {
        const [servicoDeletado] = await db<IServico>("servicos").where({ id }).delete().returning("*")
        return servicoDeletado
    }
}

export const servicoRepository = new ServicoRepository()