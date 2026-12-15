import { estoqueRepository } from "../repositories/estoque.repository"
import { AppError } from "../errors/app-error"
import { exigirAlgumCampo } from "../utils/campos"
import { CategoriaEstoque, CriarItemEstoque, IItemEstoque } from "../types/estoque"

const CATEGORIAS: CategoriaEstoque[] = ["interno", "revenda"]

function validarProduto(body: Record<string, unknown>): Partial<CriarItemEstoque> {
    const dados: Partial<CriarItemEstoque> = {}

    if (body.nome !== undefined) {
        dados.nome = String(body.nome).trim()
        if (!dados.nome) throw new AppError("O nome do produto é obrigatório.")
    }
    if (body.categoria !== undefined) {
        if (!CATEGORIAS.includes(body.categoria as CategoriaEstoque)) {
            throw new AppError("Categoria inválida. Use 'interno' ou 'revenda'.")
        }
        dados.categoria = body.categoria as CategoriaEstoque
    }
    for (const campo of ["quantidade", "quantidade_minima"] as const) {
        if (body[campo] !== undefined) {
            dados[campo] = Number(body[campo])
            if (!Number.isInteger(dados[campo]) || dados[campo] < 0) {
                throw new AppError("Quantidades devem ser números inteiros positivos.")
            }
        }
    }
    if (body.preco_unitario !== undefined) {
        dados.preco_unitario = Number(body.preco_unitario)
        if (!Number.isFinite(dados.preco_unitario) || dados.preco_unitario < 0) {
            throw new AppError("Preço unitário inválido.")
        }
    }
    if (body.ativo !== undefined) dados.ativo = Boolean(body.ativo)

    return dados
}

class EstoqueService {
    async getAll(): Promise<IItemEstoque[]> {
        return estoqueRepository.getAll()
    }

    async create(body: Record<string, unknown>): Promise<IItemEstoque> {
        const dados = validarProduto(body)
        if (!dados.nome || !dados.categoria || dados.preco_unitario === undefined) {
            throw new AppError("Nome, categoria e preço unitário são obrigatórios.")
        }
        return estoqueRepository.create(dados as CriarItemEstoque)
    }

    async update(id: string, body: Record<string, unknown>): Promise<IItemEstoque> {
        const dados = validarProduto(body)
        exigirAlgumCampo(dados)
        const item = await estoqueRepository.update(id, dados)
        if (!item) throw new AppError("Item de estoque não encontrado.", 404)
        return item
    }

    async delete(id: string): Promise<IItemEstoque> {
        const item = await estoqueRepository.delete(id)
        if (!item) throw new AppError("Item de estoque não encontrado.", 404)
        return item
    }
}

export const estoqueService = new EstoqueService()
