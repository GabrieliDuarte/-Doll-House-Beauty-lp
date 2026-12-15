import { Knex } from "knex"
import { db } from "../database/knex"
import {
    IAgendamento,
    IAgendamentoDetalhado,
    IAgendamentoServico,
    IFiltroAgendamentos,
    StatusAgendamento,
} from "../types/agendamento"

export type AtualizarAgendamento = Partial<
    Omit<IAgendamento, "id" | "criado_em" | "atualizado_em" | "data_hora"> & {
        data_hora: Date | string
    }
>

export interface NovoAgendamento {
    cliente_id: string
    profissional_id: string
    data_hora: Date
    status: StatusAgendamento
    observacoes?: string
    servicos: IAgendamentoServico[]
}

export interface Ocupacao {
    inicio: Date
    duracao_minutos: number
}

type Conexao = Knex | Knex.Transaction

class AgendamentoRepository {
    // Lista agendamentos já com cliente, profissional, procedimentos e totais
    async listar(filtro: IFiltroAgendamentos = {}, conn: Conexao = db): Promise<IAgendamentoDetalhado[]> {
        const query = conn("agendamentos as a")
            .join("clientes as c", "c.id", "a.cliente_id")
            .join("usuarios as p", "p.id", "a.profissional_id")
            .select("a.*", "c.nome as cliente_nome", "p.nome as profissional_nome")
            .orderBy("a.data_hora", "asc")

        if (filtro.id) query.where("a.id", filtro.id)
        if (filtro.cliente_id) query.where("a.cliente_id", filtro.cliente_id)
        if (filtro.profissional_id) query.where("a.profissional_id", filtro.profissional_id)
        if (filtro.de) query.where("a.data_hora", ">=", filtro.de)
        if (filtro.ate) query.where("a.data_hora", "<", filtro.ate)

        const agendamentos = await query
        if (agendamentos.length === 0) return []

        const itens = await conn("agendamento_servicos as ags")
            .join("servicos as s", "s.id", "ags.servico_id")
            .whereIn("ags.agendamento_id", agendamentos.map((a) => a.id))
            .select("ags.agendamento_id", "s.id", "s.nome", "ags.preco", "ags.duracao_minutos")
            .orderBy("s.nome", "asc")

        const servicosPorAgendamento = new Map<string, IAgendamentoServico[]>()
        for (const item of itens) {
            const lista = servicosPorAgendamento.get(item.agendamento_id) ?? []
            lista.push({ id: item.id, nome: item.nome, preco: item.preco, duracao_minutos: item.duracao_minutos })
            servicosPorAgendamento.set(item.agendamento_id, lista)
        }

        return agendamentos.map((a) => {
            const servicos = servicosPorAgendamento.get(a.id) ?? []
            return {
                ...a,
                servicos,
                valor_total: servicos.reduce((total, s) => total + s.preco, 0),
                duracao_total_minutos:
                    a.duracao_total_minutos ?? servicos.reduce((total, s) => total + s.duracao_minutos, 0),
            }
        })
    }

    async getById(id: string): Promise<IAgendamento | undefined> {
        const [agendamento] = await db<IAgendamento>("agendamentos").where({ id }).select("*")
        return agendamento
    }

    async getDetalhadoById(id: string, conn: Conexao = db): Promise<IAgendamentoDetalhado | undefined> {
        const [agendamento] = await this.listar({ id }, conn)
        return agendamento
    }

    // Horários já ocupados de um profissional num intervalo (cancelados não ocupam)
    async ocupacoes(profissional_id: string, de: Date, ate: Date, conn: Conexao = db): Promise<Ocupacao[]> {
        const linhas = await conn("agendamentos as a")
            .leftJoin("servicos as s", "s.id", "a.servico_id")
            .where("a.profissional_id", profissional_id)
            .whereNot("a.status", "cancelado")
            .where("a.data_hora", ">=", de)
            .where("a.data_hora", "<", ate)
            .select("a.data_hora", db.raw("COALESCE(a.duracao_total_minutos, s.duracao_minutos, 30) as duracao"))

        return linhas.map((l) => ({ inicio: new Date(l.data_hora), duracao_minutos: l.duracao }))
    }

    async criar(dados: NovoAgendamento, trx: Knex.Transaction): Promise<string> {
        const duracaoTotal = dados.servicos.reduce((total, s) => total + s.duracao_minutos, 0)

        const [criado] = await trx("agendamentos")
            .insert({
                cliente_id: dados.cliente_id,
                profissional_id: dados.profissional_id,
                servico_id: dados.servicos[0].id,
                data_hora: dados.data_hora,
                status: dados.status,
                observacoes: dados.observacoes,
                duracao_total_minutos: duracaoTotal,
            })
            .returning("id")

        if (!criado) {
            throw new Error("O banco não retornou agendamento cadastrado")
        }

        await trx("agendamento_servicos").insert(
            dados.servicos.map((s) => ({
                agendamento_id: criado.id,
                servico_id: s.id,
                preco: s.preco,
                duracao_minutos: s.duracao_minutos,
            }))
        )

        return criado.id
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

    async getClienteIdPorUsuario(usuario_id: string): Promise<string | undefined> {
        const cliente = await db("clientes").where({ usuario_id }).first("id")
        return cliente?.id
    }
}

export const agendamentoRepository = new AgendamentoRepository()
