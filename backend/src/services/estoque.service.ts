import { estoqueRepository } from "../repositories/estoque.repository"
import { IItemEstoque, CreateEstoqueRepoDTO, UpdateEstoqueRepoDTO } from "../types/estoque"
import { AppError } from "../errors/app-error"

const CATEGORIAS_VALIDAS = ["interno", "revenda"]

// Valida e filtra os campos aceitos de um produto (criação exige os obrigatórios)
export function validarProduto(body: Record<string, unknown>, parcial: boolean): UpdateEstoqueRepoDTO {
    const dados: UpdateEstoqueRepoDTO = {}

    if (body.nome !== undefined) {
        const nome = String(body.nome).trim()
        if (!nome) throw new AppError("O nome do produto é obrigatório.")
        dados.nome = nome
    }
    if (body.categoria !== undefined) {
        if (!CATEGORIAS_VALIDAS.includes(String(body.categoria))) {
            throw new AppError("Categoria inválida. Use 'interno' ou 'revenda'.")
        }
        dados.categoria = body.categoria as UpdateEstoqueRepoDTO["categoria"]
    }
    for (const campo of ["quantidade", "quantidade_minima"] as const) {
        if (body[campo] !== undefined) {
            const valor = Number(body[campo])
            if (!Number.isInteger(valor) || valor < 0) throw new AppError("Quantidades devem ser números inteiros positivos.")
            dados[campo] = valor
        }
    }
    if (body.preco_unitario !== undefined) {
        const preco = Number(body.preco_unitario)
        if (!Number.isFinite(preco) || preco < 0) throw new AppError("Preço unitário inválido.")
        dados.preco_unitario = preco
    }
    if (body.ativo !== undefined) dados.ativo = Boolean(body.ativo)

    if (!parcial && (!dados.nome || !dados.categoria || dados.preco_unitario === undefined)) {
        throw new AppError("Nome, categoria e preço unitário são obrigatórios.")
    }
    if (parcial && Object.keys(dados).length === 0) {
        throw new AppError("Nenhum campo válido para atualizar.")
    }
    return dados
}

const naoEncontrado = () => new AppError("Item de estoque não encontrado.", 404)

class EstoqueService {
    async create(dados: CreateEstoqueRepoDTO): Promise<IItemEstoque> {
        return estoqueRepository.create(dados)
    }

    async getAll(): Promise<IItemEstoque[]> {
        return estoqueRepository.getAll()
    }

    async getById(id: string): Promise<IItemEstoque> {
        const item = await estoqueRepository.getById(id)
        if (!item) throw naoEncontrado()
        return item
    }

    async update(id: string, dados: UpdateEstoqueRepoDTO): Promise<IItemEstoque> {
        const item = await estoqueRepository.update(id, dados)
        if (!item) throw naoEncontrado()
        return item
    }

    async delete(id: string): Promise<IItemEstoque> {
        const item = await estoqueRepository.delete(id)
        if (!item) throw naoEncontrado()
        return item
    }
}

export const estoqueService = new EstoqueService()
