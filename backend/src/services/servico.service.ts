import { db } from "../database/knex"
import { servicoRepository, CriarServico } from "../repositories/servico.repository"
import { IServico } from "../types/servico"
import { AppError } from "../errors/app-error"

// Valida e filtra os campos aceitos (criação exige todos os obrigatórios)
export function validarServico(body: Record<string, unknown>, parcial: boolean): Partial<CriarServico> {
    const dados: Partial<CriarServico> = {}

    if (body.nome !== undefined) {
        const nome = String(body.nome).trim()
        if (!nome) throw new AppError("O nome do serviço é obrigatório.")
        dados.nome = nome
    }
    if (body.descricao !== undefined) dados.descricao = String(body.descricao ?? "").trim() || undefined
    if (body.preco !== undefined) {
        const preco = Number(body.preco)
        if (!Number.isFinite(preco) || preco < 0) throw new AppError("Preço inválido.")
        dados.preco = preco
    }
    if (body.duracao_minutos !== undefined) {
        const duracao = Number(body.duracao_minutos)
        if (!Number.isInteger(duracao) || duracao < 5 || duracao > 600) {
            throw new AppError("Duração inválida (entre 5 e 600 minutos).")
        }
        dados.duracao_minutos = duracao
    }
    if (body.ativo !== undefined) dados.ativo = Boolean(body.ativo)

    if (!parcial && (!dados.nome || dados.preco === undefined || dados.duracao_minutos === undefined)) {
        throw new AppError("Nome, preço e duração em minutos são obrigatórios.")
    }
    if (parcial && Object.keys(dados).length === 0) {
        throw new AppError("Nenhum campo válido para atualizar.")
    }
    return dados
}

class ServicoService {
    async create(dados: CriarServico): Promise<IServico> {
        return servicoRepository.create(dados)
    }

    async getAll(): Promise<IServico[]> {
        return servicoRepository.getAll()
    }

    async getById(id: string): Promise<IServico> {
        const servico = await servicoRepository.getById(id)
        if (!servico) {
            throw new AppError("Serviço não encontrado.", 404)
        }
        return servico
    }

    async update(id: string, dados: Partial<CriarServico>): Promise<IServico> {
        const servico = await servicoRepository.update(id, dados)
        if (!servico) {
            throw new AppError("Serviço não encontrado.", 404)
        }
        return servico
    }

    // O banco apaga agendamentos em cascata: por isso só exclui serviço nunca usado
    async delete(id: string): Promise<IServico> {
        const usos = await Promise.all([
            db("agendamento_servicos").where({ servico_id: id }).first("servico_id"),
            db("agendamentos").where({ servico_id: id }).first("id"),
        ])
        if (usos.some(Boolean)) {
            throw new AppError("Este serviço já foi usado em agendamentos. Inative-o em vez de excluir.", 409)
        }

        const servico = await servicoRepository.delete(id)
        if (!servico) {
            throw new AppError("Serviço não encontrado.", 404)
        }
        return servico
    }
}

export const servicoService = new ServicoService()
