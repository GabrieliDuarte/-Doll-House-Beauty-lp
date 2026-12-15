import bcrypt from "bcrypt"
import "dotenv/config"
import { usuarioRepository } from "../repositories/usuario.repository"
import { AppError } from "../errors/app-error"

const SENHA_MIN = 6

export function normalizarEmail(email: string): string {
    return String(email).trim().toLowerCase()
}

export function validarSenha(senha: string): void {
    if (String(senha).length < SENHA_MIN) {
        throw new AppError(`A senha deve ter pelo menos ${SENHA_MIN} caracteres.`)
    }
}

export function hashSenha(senha: string): Promise<string> {
    return bcrypt.hash(String(senha), Number(process.env.BCRYPT_SALT) || 10)
}

export async function garantirEmailLivre(email: string): Promise<string> {
    const normalizado = normalizarEmail(email)
    if (await usuarioRepository.getByEmail(normalizado)) {
        throw new AppError("Este e-mail já está cadastrado.")
    }
    return normalizado
}
