import "dotenv/config"

export const COMISSAO_PERCENTUAL = Number(process.env.COMISSAO_PERCENTUAL ?? 0.4)

export const METODOS_PAGAMENTO = ["pix", "cartao_credito", "cartao_debito", "dinheiro"] as const
