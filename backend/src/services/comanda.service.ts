import { comandaRepository, CriarComanda } from "../repositories/comanda.repository.js"
import { IComanda } from "../types/comanda.js"

class ComandaService {
    async create(dados: CriarComanda): Promise<IComanda> {
        return comandaRepository.create(dados)
    }

    async getAll(): Promise<IComanda[]> {
        return comandaRepository.getAll()
    }

    async getById(id: string): Promise<IComanda> {
        const comanda = await comandaRepository.getById(id)
        if (!comanda) {
            throw new Error("Comanda não encontrada")
        }
        return comanda
    }

    async update(id: string, dados: Partial<CriarComanda>): Promise<IComanda> {
        const comanda = await comandaRepository.update(id, dados)
        if (!comanda) {
            throw new Error("Comanda não encontrada")
        }
        return comanda
    }

    async delete(id: string): Promise<IComanda> {
        const comanda = await comandaRepository.delete(id)
        if (!comanda) {
            throw new Error("Comanda não encontrada")
        }
        return comanda
    }
}

export const comandaService = new ComandaService()