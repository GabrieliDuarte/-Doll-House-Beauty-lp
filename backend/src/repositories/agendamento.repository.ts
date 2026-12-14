import { db } from "../database/knex.js"
import { IAgendamento, StatusAgendamento } from "../types/agendamento.js"

export type CriarAgendamento = Omit<IAgendamento, "id" | "criado_em" | "atualizado_em" | "data_hora" | "status"> & {
    data_hora: Date | string
    status?: StatusAgendamento
}

export type AtualizarAgendamento = Partial<
    Omit<IAgendamento, "id" | "criado_em" | "atualizado_em" | "data_hora"> & {
        data_hora: Date | string
    }
>

class AgendamentoRepository {
    async getAll(): Promise<IAgendamento[]> {
        return db<IAgendamento>("agendamentos").select("*").orderBy("data_hora", "asc")
    }

    async getById(id: string): Promise<IAgendamento | undefined> {
        const [agendamento] = await db<IAgendamento>("agendamentos").where({ id }).select("*")
        return agendamento
    }

    async create(dados: CriarAgendamento): Promise<IAgendamento> {
        const payload = {
            ...dados,
            status: dados.status ?? "pendente",
        }
        const [agendamentoCriado] = await db<IAgendamento>("agendamentos")
            .insert(payload as unknown as IAgendamento)
            .returning("*")
        if (!agendamentoCriado) {
            throw new Error("O banco não retornou agendamento cadastrado")
        }
        return agendamentoCriado
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<IAgendamento | undefined> {
        const [agendamentoAtualizado] = await db<IAgendamento>("agendamentos")
            .where({ id })
            .update({ ...(dados as unknown as Partial<IAgendamento>), atualizado_em: db.fn.now() })
            .returning("*")
        return agendamentoAtualizado
    }

    async delete(id: string): Promise<IAgendamento | undefined> {
        const [agendamentoDeletado] = await db<IAgendamento>("agendamentos")
            .where({ id })
            .delete()
            .returning("*")
        return agendamentoDeletado
    }
}

export const agendamentoRepository = new AgendamentoRepository()