import { Response } from "express"
import { AppError } from "./app-error"

// Converte erros conhecidos em respostas HTTP; o resto vira 500 com log
export function responderErro(res: Response, error: unknown, mensagemPadrao: string): Response {
    if (error instanceof AppError) {
        return res.status(error.status).json({ error: error.message })
    }
    const code = (error as { code?: string })?.code
    if (code === "23503") {
        return res.status(400).json({ error: "Registro relacionado não existe ou ainda está em uso." })
    }
    if (code === "23505") {
        return res.status(400).json({ error: "Já existe um registro com esses dados." })
    }
    if (code === "22P02") {
        return res.status(400).json({ error: "Identificador ou valor inválido." })
    }
    console.error(error)
    return res.status(500).json({ error: mensagemPadrao })
}
