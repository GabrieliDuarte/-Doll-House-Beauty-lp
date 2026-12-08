import bcrypt from "bcrypt"
import { usuarioRepository } from "../repositories/usuario.repository"
import { IUsuario, TipoUsuario } from "../types/user"
import "dotenv/config"

export interface RegistrarUsuarioInput {
    nome: string
    email: string
    senha: string
    cargo?: TipoUsuario
    telefone?: string
}

class UsuarioService {
    async create(dados: RegistrarUsuarioInput): Promise<Omit<IUsuario, "senha_hash">> {
        const usuarioExistente = await usuarioRepository.getByEmail(dados.email)

        if (usuarioExistente) {
            throw new Error("Este e-mail já está cadastrado.")
        }

        const saltRounds = Number(process.env.BCRYPT_SALT) || 10
        const senha_hash = await bcrypt.hash(dados.senha, saltRounds)

        return usuarioRepository.create({
            nome: dados.nome,
            email: dados.email,
            senha_hash,
            cargo: dados.cargo || "recepcionista",
            telefone: dados.telefone,
        })
    }

    async getAll(): Promise<Omit<IUsuario, "senha_hash">[]> {
        return usuarioRepository.getAll()
    }
}

export const usuarioService = new UsuarioService()