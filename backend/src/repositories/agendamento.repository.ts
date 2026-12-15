import { Knex } from "knex"
import { db } from "../database/knex"
import {
    AtualizarAgendamento,
    IAgendamento,
    IAgendamentoDetalhado,
    IAgendamentoServico,
    IFiltroAgendamentos,
    StatusAgendamento,
} from "../types/agendamento"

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

const somar = (servicos: IAgendamentoServico[], campo: "preco" | "duracao_minutos") =>
    servicos.reduce((total, s) => total + s[campo], 0)

class AgendamentoRepository {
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
        for (const { agendamento_id, ...servico } of itens) {
            servicosPorAgendamento.set(agendamento_id, [...(servicosPorAgendamento.get(agendamento_id) ?? []), servico])
        }

        return agendamentos.map((a) => {
            const servicos = servicosPorAgendamento.get(a.id) ?? []
            return {
                ...a,
                servicos,
                valor_total: somar(servicos, "preco"),
                duracao_total_minutos: a.duracao_total_minutos ?? somar(servicos, "duracao_minutos"),
            }
        })
    }

    async getById(id: string): Promise<IAgendamento | undefined> {
        return db<IAgendamento>("agendamentos").where({ id }).first()
    }

    async getDetalhadoById(id: string): Promise<IAgendamentoDetalhado | undefined> {
        const [agendamento] = await this.listar({ id })
        return agendamento
    }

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
        const [criado] = await trx("agendamentos")
            .insert({
                cliente_id: dados.cliente_id,
                profissional_id: dados.profissional_id,
                servico_id: dados.servicos[0].id,
                data_hora: dados.data_hora,
                status: dados.status,
                observacoes: dados.observacoes,
                duracao_total_minutos: somar(dados.servicos, "duracao_minutos"),
            })
            .returning("id")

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
        const [atualizado] = await db<IAgendamento>("agendamentos")
            .where({ id })
            .update({ ...dados, atualizado_em: db.fn.now() })
            .returning("*")
        return atualizado
    }

    async delete(id: string): Promise<IAgendamento | undefined> {
        const [deletado] = await db<IAgendamento>("agendamentos").where({ id }).delete().returning("*")
        return deletado
    }

    async getClienteIdPorUsuario(usuario_id: string): Promise<string | undefined> {
        const cliente = await db("clientes").where({ usuario_id }).first("id")
        return cliente?.id
    }
}

export const agendamentoRepository = new AgendamentoRepository()
