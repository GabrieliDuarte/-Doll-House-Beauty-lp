// Erro de regra de negócio com status HTTP (400, 403, 404, 409...)
export class AppError extends Error {
    constructor(message: string, public readonly status = 400) {
        super(message)
        this.name = "AppError"
    }
}
