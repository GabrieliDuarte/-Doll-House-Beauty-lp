import { anamneseRepository, CriarAnamnese } from "../repositories/anamnese.repository.js"
import { IAnamnese } from "../types/anamnese.js"

class AnamneseService {
    async create(dados: CriarAnamnese): Promise<IAnamnese> {
        return anamneseRepository.create(dados)
    }

    async getAll(): Promise<IAnamnese[]> {
        return anamneseRepository.getAll()
    }

    async getById(id: string): Promise<IAnamnese> {
        const ficha = await anamneseRepository.getById(id)
        if (!ficha) {
            throw new Error("Ficha de anamnese não encontrada")
        }
        return ficha
    }

    async getByClienteId(cliente_id: string): Promise<IAnamnese[]> {
        return anamneseRepository.getByClienteId(cliente_id)
    }

    async update(id: string, dados: Partial<CriarAnamnese>): Promise<IAnamnese> {
        const ficha = await anamneseRepository.update(id, dados)
        if (!ficha) {
            throw new Error("Ficha de anamnese não encontrada")
        }
        return ficha
    }

    async delete(id: string): Promise<IAnamnese> {
        const ficha = await anamneseRepository.delete(id)
        if (!ficha) {
            throw new Error("Ficha de anamnese não encontrada")
        }
        return ficha
    }
}

export const anamneseService = new AnamneseService()