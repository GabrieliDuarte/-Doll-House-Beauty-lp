import { servicoRepository } from "../repositories/servico.repository"
import { AppError } from "../errors/app-error"
import { exigirAlgumCampo } from "../utils/campos"
import { CriarServico, IServico } from "../types/servico"

function validarServico(body: Record<string, unknown>): Partial<CriarServico> {
    const dados: Partial<CriarServico> = {}

    if (body.nome !== undefined) {
        dados.nome = String(body.nome).trim()
        if (!dados.nome) throw new AppError("O nome do serviço é obrigatório.")
    }
    if (body.descricao !== undefined) {
        dados.descricao = String(body.descricao ?? "").trim() || undefined
    }
    if (body.preco !== undefined) {
        dados.preco = Number(body.preco)
        if (!Number.isFinite(dados.preco) || dados.preco < 0) throw new AppError("Preço inválido.")
    }
    if (body.duracao_minutos !== undefined) {
        dados.duracao_minutos = Number(body.duracao_minutos)
        if (!Number.isInteger(dados.duracao_minutos) || dados.duracao_minutos < 5 || dados.duracao_minutos > 600) {
            throw new AppError("Duração inválida (entre 5 e 600 minutos).")
        }
    }
    if (body.ativo !== undefined) dados.ativo = Boolean(body.ativo)

    return dados
}

class ServicoService {
    async getAll(): Promise<IServico[]> {
        return servicoRepository.getAll()
    }

    async create(body: Record<string, unknown>): Promise<IServico> {
        const dados = validarServico(body)
        if (!dados.nome || dados.preco === undefined || dados.duracao_minutos === undefined) {
            throw new AppError("Nome, preço e duração em minutos são obrigatórios.")
        }
        return servicoRepository.create(dados as CriarServico)
    }

    async update(id: string, body: Record<string, unknown>): Promise<IServico> {
        const dados = validarServico(body)
        exigirAlgumCampo(dados)
        const servico = await servicoRepository.update(id, dados)
        if (!servico) throw new AppError("Serviço não encontrado.", 404)
        return servico
    }

    async delete(id: string): Promise<IServico> {
        if (await servicoRepository.estaEmUso(id)) {
            throw new AppError("Este serviço já foi usado em agendamentos. Inative-o em vez de excluir.", 409)
        }
        const servico = await servicoRepository.delete(id)
        if (!servico) throw new AppError("Serviço não encontrado.", 404)
        return servico
    }
}

export const servicoService = new ServicoService()
