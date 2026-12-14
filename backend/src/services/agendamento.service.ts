import {
    agendamentoRepository,
    CriarAgendamento,
    AtualizarAgendamento,
} from "../repositories/agendamento.repository.js"
import { IAgendamento } from "../types/agendamento.js"

class AgendamentoService {
    async create(dados: CriarAgendamento): Promise<IAgendamento> {
        return agendamentoRepository.create(dados)
    }

    async getAll(): Promise<IAgendamento[]> {
        return agendamentoRepository.getAll()
    }

    async getById(id: string): Promise<IAgendamento> {
        const agendamento = await agendamentoRepository.getById(id)
        if (!agendamento) {
            throw new Error("Agendamento não encontrado")
        }
        return agendamento
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<IAgendamento> {
        const agendamento = await agendamentoRepository.update(id, dados)
        if (!agendamento) {
            throw new Error("Agendamento não encontrado")
        }
        return agendamento
    }

    async delete(id: string): Promise<IAgendamento> {
        const agendamento = await agendamentoRepository.delete(id)
        if (!agendamento) {
            throw new Error("Agendamento não encontrado")
        }
        return agendamento
    }
}

export const agendamentoService = new AgendamentoService()