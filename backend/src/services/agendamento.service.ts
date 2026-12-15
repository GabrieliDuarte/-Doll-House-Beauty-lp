import { db } from "../database/knex"
import { agendamentoRepository, Ocupacao } from "../repositories/agendamento.repository"
import { AppError } from "../errors/app-error"
import { exigirAlgumCampo } from "../utils/campos"
import { JwtPayLoad } from "../middleware/autenticacao"
import { AGENDA, GRADE_DE_HORARIOS, MINUTOS, horaParaMinutos, intervaloDoDia, montarDataHora, partesNoFusoDoSalao } from "../config/agenda"
import { COMISSAO_PERCENTUAL, METODOS_PAGAMENTO } from "../config/financeiro"
import { IComanda, MetodoPagamento } from "../types/comanda"
import {
    AtualizarAgendamento,
    IAgendamento,
    IAgendamentoDetalhado,
    IFiltroAgendamentos,
    STATUS_AGENDAMENTO,
    StatusAgendamento,
} from "../types/agendamento"

export interface CriarAgendamentoInput {
    cliente_id?: string
    profissional_id: string
    servico_ids: string[]
    data_hora: string
    observacoes?: string
    status?: StatusAgendamento
}

const STATUS_EM_ABERTO: StatusAgendamento[] = ["pendente", "confirmado"]
const STATUS_LABEL: Record<StatusAgendamento, string> = {
    pendente: "pendente",
    confirmado: "confirmado",
    concluido: "concluído",
    cancelado: "cancelado",
}

export function validarStatus(status: unknown): void {
    if (status !== undefined && !STATUS_AGENDAMENTO.includes(status as StatusAgendamento)) {
        throw new AppError(`Status inválido. Use: ${STATUS_AGENDAMENTO.join(", ")}.`)
    }
}

function garantirEmAberto(status: StatusAgendamento): void {
    if (!STATUS_EM_ABERTO.includes(status)) {
        throw new AppError(`Este agendamento já está ${STATUS_LABEL[status]}.`)
    }
}

function haConflito(inicio: Date, duracaoMinutos: number, ocupacoes: Ocupacao[]): boolean {
    const comeco = inicio.getTime()
    const fim = comeco + duracaoMinutos * 60_000
    return ocupacoes.some((o) => {
        const oInicio = o.inicio.getTime()
        return comeco < oInicio + o.duracao_minutos * 60_000 && oInicio < fim
    })
}

async function detalhado(id: string): Promise<IAgendamentoDetalhado> {
    const agendamento = await agendamentoRepository.getDetalhadoById(id)
    if (!agendamento) throw new AppError("Agendamento não encontrado.", 404)
    return agendamento
}

class AgendamentoService {
    async disponibilidade(profissional_id: string, data: string, duracao: number) {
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
        const cliente_id =
            usuario.cargo === "cliente" ? await agendamentoRepository.getClienteIdPorUsuario(usuario.id) : input.cliente_id

        if (!cliente_id) {
            throw new AppError(
                usuario.cargo === "cliente"
                    ? "Sua ficha de cliente não foi encontrada. Procure a recepção."
                    : "cliente_id é obrigatório."
            )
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
        if (minutos < MINUTOS.primeiro || minutos > MINUTOS.ultimo || minutos % AGENDA.intervaloMinutos !== 0) {
            throw new AppError(`Horário fora da agenda do salão (${AGENDA.primeiroHorario} às ${AGENDA.ultimoHorario}).`)
        }

        const id = await db.transaction(async (trx) => {
            const profissional = await trx("usuarios")
                .where({ id: input.profissional_id })
                .forUpdate()
                .first("id", "cargo", "ativo")

            if (!profissional || profissional.cargo !== "profissional" || profissional.ativo === false) {
                throw new AppError("Profissional não encontrada ou indisponível.", 404)
            }

            const servicos = await trx("servicos").whereIn("id", servicoIds).select("id", "nome", "preco", "duracao_minutos", "ativo")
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
                    cliente_id,
                    profissional_id: input.profissional_id,
                    data_hora: dataHora,
                    status: input.status ?? "confirmado",
                    observacoes: input.observacoes,
                    servicos: itens,
                },
                trx
            )
        })

        return detalhado(id)
    }

    async listar(filtro: IFiltroAgendamentos = {}): Promise<IAgendamentoDetalhado[]> {
        return agendamentoRepository.listar(filtro)
    }

    async listarDoUsuarioCliente(usuario_id: string): Promise<IAgendamentoDetalhado[]> {
        const cliente_id = await agendamentoRepository.getClienteIdPorUsuario(usuario_id)
        return cliente_id ? agendamentoRepository.listar({ cliente_id }) : []
    }

    async cancelar(id: string, usuario: JwtPayLoad): Promise<IAgendamentoDetalhado> {
        const agendamento = await agendamentoRepository.getById(id)
        if (!agendamento) throw new AppError("Agendamento não encontrado.", 404)

        if (usuario.cargo === "cliente") {
            const cliente_id = await agendamentoRepository.getClienteIdPorUsuario(usuario.id)
            if (agendamento.cliente_id !== cliente_id) {
                throw new AppError("Agendamento não encontrado.", 404)
            }
            if (new Date(agendamento.data_hora).getTime() <= Date.now()) {
                throw new AppError("Não é possível cancelar um atendimento que já passou.")
            }
        }

        garantirEmAberto(agendamento.status)
        await agendamentoRepository.update(id, { status: "cancelado" })
        return detalhado(id)
    }

    async concluir(id: string, metodo_pagamento: MetodoPagamento) {
        if (!METODOS_PAGAMENTO.includes(metodo_pagamento)) {
            throw new AppError(`Método de pagamento inválido. Use: ${METODOS_PAGAMENTO.join(", ")}.`)
        }

        const comanda = await db.transaction(async (trx) => {
            const agendamento = await trx("agendamentos").where({ id }).forUpdate().first()
            if (!agendamento) throw new AppError("Agendamento não encontrado.", 404)
            garantirEmAberto(agendamento.status)

            const [{ total }] = await trx("agendamento_servicos")
                .where({ agendamento_id: id })
                .sum<{ total: number | null }[]>("preco as total")
            const valorTotal = total ?? 0

            await trx("agendamentos").where({ id }).update({ status: "concluido", atualizado_em: trx.fn.now() })

            const [criada] = await trx<IComanda>("comandas")
                .insert({
                    agendamento_id: id,
                    cliente_id: agendamento.cliente_id,
                    profissional_id: agendamento.profissional_id,
                    valor_total: valorTotal,
                    valor_comissao: Math.round(valorTotal * COMISSAO_PERCENTUAL * 100) / 100,
                    metodo_pagamento,
                    status: "paga",
                })
                .returning("*")
            return criada
        })

        return { agendamento: await detalhado(id), comanda }
    }

    async update(id: string, { status, observacoes }: AtualizarAgendamento): Promise<IAgendamento> {
        validarStatus(status)
        const dados: AtualizarAgendamento = {}
        if (status !== undefined) dados.status = status
        if (observacoes !== undefined) dados.observacoes = String(observacoes)
        exigirAlgumCampo(dados)

        const agendamento = await agendamentoRepository.update(id, dados)
        if (!agendamento) throw new AppError("Agendamento não encontrado.", 404)
        return agendamento
    }

    async delete(id: string): Promise<IAgendamento> {
        const agendamento = await agendamentoRepository.delete(id)
        if (!agendamento) throw new AppError("Agendamento não encontrado.", 404)
        return agendamento
    }
}

export const agendamentoService = new AgendamentoService()
