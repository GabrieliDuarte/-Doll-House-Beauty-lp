import bcrypt from "bcrypt"
import "dotenv/config"
import { usuarioRepository } from "../repositories/usuario.repository"
import { AppError } from "../errors/app-error"

// Regras de credenciais compartilhadas por cadastro de cliente, cadastro de equipe e seed
export const SENHA_MIN = 6

export function normalizarEmail(email: string): string {
    return email.trim().toLowerCase()
}

export function validarSenha(senha: string): void {
    if (String(senha).length < SENHA_MIN) {
        throw new AppError(`A senha deve ter pelo menos ${SENHA_MIN} caracteres.`)
    }
}

export function hashSenha(senha: string): Promise<string> {
    return bcrypt.hash(senha, Number(process.env.BCRYPT_SALT) || 10)
}

// Normaliza o e-mail e garante que ainda não existe usuário com ele
export async function garantirEmailLivre(email: string): Promise<string> {
    const normalizado = normalizarEmail(email)
    if (await usuarioRepository.getByEmail(normalizado)) {
        throw new AppError("Este e-mail já está cadastrado.")
    }
    return normalizado
}
