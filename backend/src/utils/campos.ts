import { AppError } from "../errors/app-error"

export function escolherCampos<T>(body: unknown, campos: readonly (keyof T & string)[]): Partial<T> {
    const origem = (body ?? {}) as Record<string, unknown>
    const dados: Partial<T> = {}

    for (const campo of campos) {
        if (origem[campo] !== undefined) dados[campo] = origem[campo] as T[typeof campo]
    }

    return dados
}

export function exigirAlgumCampo(dados: object): void {
    if (Object.keys(dados).length === 0) {
        throw new AppError("Nenhum campo válido para atualizar.")
    }
}
