import { db } from "../database/knex"
import {
    agendamentoRepository,
    AtualizarAgendamento,
    Ocupacao,
} from "../repositories/agendamento.repository"
import {
    IAgendamento,
    IAgendamentoDetalhado,
    IFiltroAgendamentos,
    StatusAgendamento,
} from "../types/agendamento"
import { JwtPayLoad } from "../middleware/autenticacao"
import { AppError } from "../errors/app-error"
import {
    AGENDA,
    GRADE_DE_HORARIOS,
    MINUTOS,
    horaParaMinutos,
    intervaloDoDia,
    montarDataHora,
    partesNoFusoDoSalao,
} from "../config/agenda"
import { COMISSAO_PERCENTUAL, METODOS_PAGAMENTO } from "../config/financeiro"
import { IComanda, MetodoPagamento } from "../types/comanda"

export interface CriarAgendamentoInput {
    cliente_id?: string // obrigatório quando a equipe agenda para um cliente
    profissional_id: string
    servico_ids: string[]
    data_hora: string
    observacoes?: string
    status?: StatusAgendamento
}

export interface HorarioDisponivel {
    hora: string
    disponivel: boolean
}

const STATUS_CANCELAVEIS: StatusAgendamento[] = ["pendente", "confirmado"]
const STATUS_LABEL: Record<StatusAgendamento, string> = {
    pendente: "pendente",
    confirmado: "confirmado",
    concluido: "concluído",
    cancelado: "cancelado",
}

function haConflito(inicio: Date, duracaoMinutos: number, ocupacoes: Ocupacao[]): boolean {
    const fim = inicio.getTime() + duracaoMinutos * 60_000
    return ocupacoes.some((o) => {
        const oInicio = o.inicio.getTime()
        const oFim = oInicio + o.duracao_minutos * 60_000
        return inicio.getTime() < oFim && oInicio < fim
    })
}

class AgendamentoService {
    // Grade de horários do dia, marcando os que não cabem na agenda do profissional
    async disponibilidade(profissional_id: string, data: string, duracao: number): Promise<HorarioDisponivel[]> {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) {
            throw new AppError("Data inválida. Use o formato AAAA-MM-DD.")
        }

        const { de, ate } = intervaloDoDia(data)
        const ocupacoes = await agendamentoRepository.ocupacoes(profissional_id, de, ate)
        const agora = Date.now()
        return GRADE_DE_HORARIOS.map((hora) => {
            const inicio = montarDataHora(data, hora)
            const disponivel =
                inicio.getTime() > agora &&
                horaParaMinutos(hora) + duracao <= MINUTOS.fechamento &&
                !haConflito(inicio, duracao, ocupacoes)
            return { hora, disponivel }
        })
    }

    async create(input: CriarAgendamentoInput, usuario: JwtPayLoad): Promise<IAgendamentoDetalhado> {
        // Cliente sempre agenda para si mesmo; a equipe informa o cliente_id
        let cliente_id = input.cliente_id
        if (usuario.cargo === "cliente") {
            cliente_id = await agendamentoRepository.getClienteIdPorUsuario(usuario.id)
            if (!cliente_id) {
                throw new AppError("Sua ficha de cliente não foi encontrada. Procure a recepção.", 400)
            }
        }
        if (!cliente_id) {
            throw new AppError("cliente_id é obrigatório.")
        }

        const servicoIds = [...new Set(input.servico_ids)]
        if (servicoIds.length === 0) {
            throw new AppError("Escolha ao menos um procedimento.")
        }

        const dataHora = new Date(input.data_hora)
        if (Number.isNaN(dataHora.getTime())) {
            throw new AppError("Data/hora inválida.")
        }
        if (dataHora.getTime() <= Date.now()) {
            throw new AppError("Escolha um horário no futuro.")
        }

        const { data, minutos } = partesNoFusoDoSalao(dataHora)
        if (
            minutos < MINUTOS.primeiro ||
            minutos > MINUTOS.ultimo ||
            minutos % AGENDA.intervaloMinutos !== 0
        ) {
            throw new AppError(
                `Horário fora da agenda do salão (${AGENDA.primeiroHorario} às ${AGENDA.ultimoHorario}).`
            )
        }

        const id = await db.transaction(async (trx) => {
            // Trava a linha do profissional: dois agendamentos simultâneos
            // para a mesma pessoa são processados um de cada vez.
            const profissional = await trx("usuarios")
                .where({ id: input.profissional_id })
                .forUpdate()
                .first("id", "cargo", "ativo")

            if (!profissional || profissional.cargo !== "profissional" || profissional.ativo === false) {
                throw new AppError("Profissional não encontrada ou indisponível.", 404)
            }

            const servicos = await trx("servicos").whereIn("id", servicoIds).select("*")
            if (servicos.length !== servicoIds.length || servicos.some((s) => s.ativo === false)) {
                throw new AppError("Um ou mais procedimentos não estão disponíveis.")
            }

            const itens = servicos.map(({ id, nome, preco, duracao_minutos }) => ({ id, nome, preco, duracao_minutos }))
            const duracaoTotal = itens.reduce((total, s) => total + s.duracao_minutos, 0)

            if (minutos + duracaoTotal > MINUTOS.fechamento) {
                throw new AppError(`Os procedimentos escolhidos terminariam depois das ${AGENDA.fechamento}.`)
            }

            const { de, ate } = intervaloDoDia(data)
            const ocupacoes = await agendamentoRepository.ocupacoes(input.profissional_id, de, ate, trx)
            if (haConflito(dataHora, duracaoTotal, ocupacoes)) {
                throw new AppError("Este horário não está mais disponível para esta profissional. Escolha outro.", 409)
            }

            return agendamentoRepository.criar(
                {
                    cliente_id: cliente_id!,
                    profissional_id: input.profissional_id,
                    data_hora: dataHora,
                    status: input.status ?? "confirmado",
                    observacoes: input.observacoes,
                    servicos: itens,
                },
                trx
            )
        })

        return (await agendamentoRepository.getDetalhadoById(id))!
    }

    async listar(filtro: IFiltroAgendamentos = {}): Promise<IAgendamentoDetalhado[]> {
        return agendamentoRepository.listar(filtro)
    }

    // Agendamentos do cliente logado (todo o histórico)
    async listarDoUsuarioCliente(usuario_id: string): Promise<IAgendamentoDetalhado[]> {
        const cliente_id = await agendamentoRepository.getClienteIdPorUsuario(usuario_id)
        if (!cliente_id) return []
        return agendamentoRepository.listar({ cliente_id })
    }

    async cancelar(id: string, usuario: JwtPayLoad): Promise<IAgendamentoDetalhado> {
        const agendamento = await agendamentoRepository.getById(id)
        if (!agendamento) {
            throw new AppError("Agendamento não encontrado.", 404)
        }

        if (usuario.cargo === "cliente") {
            const cliente_id = await agendamentoRepository.getClienteIdPorUsuario(usuario.id)
            if (agendamento.cliente_id !== cliente_id) {
                throw new AppError("Agendamento não encontrado.", 404)
            }
            if (new Date(agendamento.data_hora).getTime() <= Date.now()) {
                throw new AppError("Não é possível cancelar um atendimento que já passou.")
            }
        }

        if (!STATUS_CANCELAVEIS.includes(agendamento.status)) {
            throw new AppError(`Este agendamento já está ${STATUS_LABEL[agendamento.status]}.`)
        }

        await agendamentoRepository.update(id, { status: "cancelado" })
        return (await agendamentoRepository.getDetalhadoById(id))!
    }

    // Conclui o atendimento e gera a comanda (faturamento + comissão) na mesma transação
    async concluir(
        id: string,
        metodo_pagamento: MetodoPagamento
    ): Promise<{ agendamento: IAgendamentoDetalhado; comanda: IComanda }> {
        if (!METODOS_PAGAMENTO.includes(metodo_pagamento)) {
            throw new AppError(`Método de pagamento inválido. Use: ${METODOS_PAGAMENTO.join(", ")}.`)
        }

        const comanda = await db.transaction(async (trx) => {
            const agendamento = await trx("agendamentos").where({ id }).forUpdate().first()
            if (!agendamento) {
                throw new AppError("Agendamento não encontrado.", 404)
            }
            if (!STATUS_CANCELAVEIS.includes(agendamento.status)) {
                throw new AppError(`Este agendamento já está ${STATUS_LABEL[agendamento.status as StatusAgendamento]}.`)
            }

            const [{ total }] = await trx("agendamento_servicos")
                .where({ agendamento_id: id })
                .sum<{ total: number | null }[]>("preco as total")
            const valorTotal = total ?? 0
            const valorComissao = Math.round(valorTotal * COMISSAO_PERCENTUAL * 100) / 100

            await trx("agendamentos").where({ id }).update({ status: "concluido", atualizado_em: trx.fn.now() })

            const [criada] = await trx("comandas")
                .insert({
                    agendamento_id: id,
                    cliente_id: agendamento.cliente_id,
                    profissional_id: agendamento.profissional_id,
                    valor_total: valorTotal,
                    valor_comissao: valorComissao,
                    metodo_pagamento,
                    status: "paga",
                })
                .returning("*")
            return criada as IComanda
        })

        const agendamento = (await agendamentoRepository.getDetalhadoById(id))!
        return { agendamento, comanda }
    }

    async getById(id: string): Promise<IAgendamento> {
        const agendamento = await agendamentoRepository.getById(id)
        if (!agendamento) {
            throw new AppError("Agendamento não encontrado.", 404)
        }
        return agendamento
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<IAgendamento> {
        const agendamento = await agendamentoRepository.update(id, dados)
        if (!agendamento) {
            throw new AppError("Agendamento não encontrado.", 404)
        }
        return agendamento
    }

    async delete(id: string): Promise<IAgendamento> {
        const agendamento = await agendamentoRepository.delete(id)
        if (!agendamento) {
            throw new AppError("Agendamento não encontrado.", 404)
        }
        return agendamento
    }
}

export const agendamentoService = new AgendamentoService()
