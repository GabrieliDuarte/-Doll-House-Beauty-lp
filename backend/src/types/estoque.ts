export type CategoriaEstoque = "interno" | "revenda"

export interface IItemEstoque {
    id: string
    nome: string
    categoria: CategoriaEstoque
    quantidade: number
    quantidade_minima: number
    preco_unitario: number
    ativo: boolean
    criado_em: Date
    atualizado_em: Date
}

export interface CriarItemEstoque {
    nome: string
    categoria: CategoriaEstoque
    quantidade?: number
    quantidade_minima?: number
    preco_unitario: number
    ativo?: boolean
}
