import { estoqueRepository } from "../repositories/estoque.repository.js"
import {
    IItemEstoque,
    CreateEstoqueRepoDTO,
    UpdateEstoqueRepoDTO,
} from "../types/estoque.js"

class EstoqueService {
    async create(dados: CreateEstoqueRepoDTO): Promise<IItemEstoque> {
        return estoqueRepository.create(dados)
    }

    async getAll(): Promise<IItemEstoque[]> {
        return estoqueRepository.getAll()
    }

    async getById(id: string): Promise<IItemEstoque> {
        const item = await estoqueRepository.getById(id)
        if (!item) {
            throw new Error("Item de estoque não encontrado")
        }
        return item
    }

    async update(id: string, dados: UpdateEstoqueRepoDTO): Promise<IItemEstoque> {
        const item = await estoqueRepository.update(id, dados)
        if (!item) {
            throw new Error("Item de estoque não encontrado")
        }
        return item
    }

    async delete(id: string): Promise<IItemEstoque> {
        const item = await estoqueRepository.delete(id)
        if (!item) {
            throw new Error("Item de estoque não encontrado")
        }
        return item
    }
}

export const estoqueService = new EstoqueService()