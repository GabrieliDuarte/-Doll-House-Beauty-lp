import { servicoRepository, CriarServico } from "../repositories/servico.repository.js"
import { IServico } from "../types/servico.js"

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
            throw new Error("Serviço não encontrado")
        }
        return servico
    }

    async update(id: string, dados: Partial<CriarServico>): Promise<IServico> {
        const servico = await servicoRepository.update(id, dados)
        if (!servico) {
            throw new Error("Serviço não encontrado")
        }
        return servico
    }

    async delete(id: string): Promise<IServico> {
        const servico = await servicoRepository.delete(id)
        if (!servico) {
            throw new Error("Serviço não encontrado")
        }
        return servico
    }
}

export const servicoService = new ServicoService()