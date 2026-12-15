import { comandaRepository } from "../repositories/comanda.repository"
import { AppError } from "../errors/app-error"
import { escolherCampos, exigirAlgumCampo } from "../utils/campos"
import { METODOS_PAGAMENTO } from "../config/financeiro"
import { CriarComanda, IComanda, STATUS_COMANDA } from "../types/comanda"

const CAMPOS: (keyof CriarComanda)[] = [
    "cliente_id",
    "profissional_id",
    "valor_total",
    "metodo_pagamento",
    "status",
    "valor_comissao",
]

function validarComanda(body: unknown): Partial<CriarComanda> {
    const dados = escolherCampos<CriarComanda>(body, CAMPOS)

    if (dados.metodo_pagamento && !METODOS_PAGAMENTO.includes(dados.metodo_pagamento)) {
        throw new AppError(`Método de pagamento inválido. Use: ${METODOS_PAGAMENTO.join(", ")}.`)
    }
    if (dados.status && !STATUS_COMANDA.includes(dados.status)) {
        throw new AppError(`Status inválido. Use: ${STATUS_COMANDA.join(", ")}.`)
    }
    for (const campo of ["valor_total", "valor_comissao"] as const) {
        if (dados[campo] !== undefined && (!Number.isFinite(Number(dados[campo])) || Number(dados[campo]) < 0)) {
            throw new AppError("Valores da comanda devem ser números positivos.")
        }
    }

    return dados
}

class ComandaService {
    async getAll(): Promise<IComanda[]> {
        return comandaRepository.getAll()
    }

    async create(body: unknown): Promise<IComanda> {
        const dados = validarComanda(body)
        if (!dados.cliente_id || !dados.profissional_id || dados.valor_total === undefined || !dados.metodo_pagamento) {
            throw new AppError("cliente_id, profissional_id, valor_total e metodo_pagamento são obrigatórios.")
        }
        return comandaRepository.create(dados as CriarComanda)
    }

    async update(id: string, body: unknown): Promise<IComanda> {
        const dados = validarComanda(body)
        exigirAlgumCampo(dados)
        const comanda = await comandaRepository.update(id, dados)
        if (!comanda) throw new AppError("Comanda não encontrada.", 404)
        return comanda
    }

    async delete(id: string): Promise<IComanda> {
        const comanda = await comandaRepository.delete(id)
        if (!comanda) throw new AppError("Comanda não encontrada.", 404)
        return comanda
    }
}

export const comandaService = new ComandaService()
