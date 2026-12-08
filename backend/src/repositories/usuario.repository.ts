import { db } from "../database/knex" 
import { IUsuario, ICriarUsuarioDTO } from "../types/user"

class UsuarioRepository {
    async getAll(): Promise<Omit<IUsuario, "senha_hash">[]> {
        return db<IUsuario>("usuarios").select(
            "id",
            "nome",
            "email",
            "cargo",
            "telefone",
            "criado_em",
            "atualizado_em"
        )
    }

    async getById(id: string): Promise<IUsuario | undefined> {
        const [usuario] = await db<IUsuario>("usuarios").where({ id }).select("*")
        return usuario
    }

    async getByEmail(email: string): Promise<IUsuario | undefined> {
        const [usuario] = await db<IUsuario>("usuarios").where({ email }).select("*")
        return usuario
    }

    async create(dados: ICriarUsuarioDTO): Promise<Omit<IUsuario, "senha_hash">> {
        const [usuarioCriado] = await db<IUsuario>("usuarios")
            .insert(dados)
            .returning(["id", "nome", "email", "cargo", "telefone", "criado_em", "atualizado_em"])

        if (!usuarioCriado) {
            throw new Error("O banco não retornou usuário cadastrado")
        }

        return usuarioCriado
    }
}

export const usuarioRepository = new UsuarioRepository()