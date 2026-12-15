import "dotenv/config"

// Percentual de comissão da profissional sobre o valor do atendimento (0.4 = 40%)
export const COMISSAO_PERCENTUAL = Number(process.env.COMISSAO_PERCENTUAL ?? 0.4)

export const METODOS_PAGAMENTO = ["pix", "cartao_credito", "cartao_debito", "dinheiro"] as const
