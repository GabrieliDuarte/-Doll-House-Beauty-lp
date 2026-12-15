import { Response } from "express"

export class AppError extends Error {
    constructor(message: string, public readonly status = 400) {
        super(message)
        this.name = "AppError"
    }
}

const ERROS_DO_BANCO: Record<string, string> = {
    "23503": "Registro relacionado não existe ou ainda está em uso.",
    "23505": "Já existe um registro com esses dados.",
    "22P02": "Identificador ou valor inválido.",
}

export function responderErro(res: Response, error: unknown, mensagemPadrao: string): Response {
    if (error instanceof AppError) {
        return res.status(error.status).json({ error: error.message })
    }

    const mensagemBanco = ERROS_DO_BANCO[(error as { code?: string })?.code ?? ""]
    if (mensagemBanco) {
        return res.status(400).json({ error: mensagemBanco })
    }

    console.error(error)
    return res.status(500).json({ error: mensagemPadrao })
}
