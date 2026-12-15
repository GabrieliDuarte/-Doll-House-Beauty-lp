import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import "dotenv/config"
import { usuarioRepository } from "../repositories/usuario.repository"
import { AppError } from "../errors/app-error"
import { TipoUsuario } from "../types/user"
import { garantirEmailLivre, hashSenha, normalizarEmail, validarSenha } from "./credenciais"

export interface LoginData {
    email: string
    senha: string
}

export interface RegistroClienteData extends LoginData {
    nome: string
    telefone: string
}

interface UsuarioSessao {
    id: string
    nome: string
    email: string
    cargo: TipoUsuario
}

export interface LoginResponse {
    token: string
    user: UsuarioSessao
}

function gerarSessao({ id, nome, email, cargo }: UsuarioSessao): LoginResponse {
    const key = process.env.JWT_KEY
    if (!key) throw new Error("JWT_KEY não configurado no .env.")

    const user = { id, nome, email, cargo }
    return { token: jwt.sign(user, key, { expiresIn: "8h" }), user }
}

class AuthService {
    async login(dados: LoginData): Promise<LoginResponse> {
        const usuario = await usuarioRepository.getByEmail(normalizarEmail(dados.email))

        if (!usuario || !(await bcrypt.compare(String(dados.senha), usuario.senha_hash))) {
            throw new AppError("E-mail ou senha incorretos.", 401)
        }

        if (usuario.ativo === false) {
            throw new AppError("Usuário inativo. Procure a recepção do salão.", 401)
        }

        return gerarSessao(usuario)
    }

    async registrarCliente(dados: RegistroClienteData): Promise<LoginResponse> {
        validarSenha(dados.senha)
        const email = await garantirEmailLivre(dados.email)

        const usuario = await usuarioRepository.createCliente({
            nome: String(dados.nome).trim(),
            email,
            senha_hash: await hashSenha(dados.senha),
            cargo: "cliente",
            telefone: String(dados.telefone).trim(),
        })

        return gerarSessao(usuario)
    }
}

export const authService = new AuthService()
