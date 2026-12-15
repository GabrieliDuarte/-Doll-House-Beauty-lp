import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { usuarioRepository } from "../repositories/usuario.repository"
import { TipoUsuario } from "../types/user"
import { AppError } from "../errors/app-error"
import { garantirEmailLivre, hashSenha, normalizarEmail, validarSenha } from "./credenciais"
import "dotenv/config"

export interface LoginData {
    email: string
    senha: string
}

export interface RegistroClienteData {
    nome: string
    email: string
    telefone: string
    senha: string
}

export interface LoginResponse {
    token: string
    user: {
        id: string
        nome: string
        email: string
        cargo: TipoUsuario
    }
}

function getJwtKey(): string {
    const key = process.env.JWT_KEY
    if (!key) {
        throw new Error("JWT_KEY não configurado no .env.")
    }
    return key
}

function gerarSessao(usuario: LoginResponse["user"]): LoginResponse {
    const user = {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        cargo: usuario.cargo,
    }

    const token = jwt.sign(user, getJwtKey(), { expiresIn: "8h" })

    return { token, user }
}

class AuthService {
    async login(dados: LoginData): Promise<LoginResponse> {
        const usuario = await usuarioRepository.getByEmail(normalizarEmail(dados.email))

        if (!usuario || !(await bcrypt.compare(dados.senha, usuario.senha_hash))) {
            throw new AppError("E-mail ou senha incorretos.", 401)
        }

        if (usuario.ativo === false) {
            throw new AppError("Usuário inativo. Procure a recepção do salão.", 401)
        }

        return gerarSessao(usuario)
    }

    // Cadastro público: sempre cria o perfil "cliente", independente do que vier no body.
    async registrarCliente(dados: RegistroClienteData): Promise<LoginResponse> {
        validarSenha(dados.senha)
        const email = await garantirEmailLivre(dados.email)
        const senha_hash = await hashSenha(dados.senha)

        const usuario = await usuarioRepository.createCliente({
            nome: dados.nome.trim(),
            email,
            senha_hash,
            cargo: "cliente",
            telefone: dados.telefone.trim(),
        })

        return gerarSessao(usuario)
    }
}

export const authService = new AuthService()
