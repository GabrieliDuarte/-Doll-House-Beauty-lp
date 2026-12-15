export interface IServico {
    id: string
    nome: string
    descricao?: string
    preco: number
    duracao_minutos: number
    ativo: boolean
    criado_em: Date
    atualizado_em: Date
}

export type CriarServico = Omit<IServico, "id" | "criado_em" | "atualizado_em" | "ativo"> & { ativo?: boolean }
