import { Knex } from "knex"
import { db } from "../database/knex"
import { IUsuario, ICriarUsuarioDTO } from "../types/user"

const CAMPOS_PUBLICOS = [
    "id",
    "nome",
    "email",
    "cargo",
    "telefone",
    "ativo",
    "criado_em",
    "atualizado_em",
] as const

export type UsuarioPublico = Omit<IUsuario, "senha_hash">

// Garante a ficha em "clientes" ligada ao login (agendamentos apontam para ela).
// Reaproveita a ficha que a recepção já tenha criado com o mesmo e-mail.
// atualizarDados: no cadastro, nome/telefone informados pela cliente substituem os da ficha.
async function vincularFichaCliente(
    trx: Knex.Transaction,
    usuario: Pick<IUsuario, "id" | "nome" | "email" | "telefone">,
    atualizarDados: boolean
): Promise<void> {
    const ficha = await trx("clientes")
        .where({ usuario_id: usuario.id })
        .orWhere({ email: usuario.email })
        .first("id")

    if (ficha) {
        await trx("clientes")
            .where({ id: ficha.id })
            .update({
                usuario_id: usuario.id,
                ...(atualizarDados && { nome: usuario.nome, telefone: usuario.telefone, atualizado_em: trx.fn.now() }),
            })
    } else {
        await trx("clientes").insert({
            usuario_id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            telefone: usuario.telefone || "Não informado",
        })
    }
}

class UsuarioRepository {
    async getAll(): Promise<UsuarioPublico[]> {
        return db<IUsuario>("usuarios").select(...CAMPOS_PUBLICOS).orderBy("nome", "asc")
    }

    async getProfissionaisAtivos(): Promise<Pick<IUsuario, "id" | "nome">[]> {
        return db<IUsuario>("usuarios")
            .where({ cargo: "profissional", ativo: true })
            .select("id", "nome")
            .orderBy("nome", "asc")
    }

    async getById(id: string): Promise<IUsuario | undefined> {
        const [usuario] = await db<IUsuario>("usuarios").where({ id }).select("*")
        return usuario
    }

    async getByEmail(email: string): Promise<IUsuario | undefined> {
        const [usuario] = await db<IUsuario>("usuarios").where({ email }).select("*")
        return usuario
    }

    async create(dados: ICriarUsuarioDTO): Promise<UsuarioPublico> {
        const [usuarioCriado] = await db<IUsuario>("usuarios")
            .insert(dados)
            .returning([...CAMPOS_PUBLICOS])

        if (!usuarioCriado) {
            throw new Error("O banco não retornou usuário cadastrado")
        }

        return usuarioCriado
    }

    async update(
        id: string,
        dados: Partial<Pick<IUsuario, "nome" | "telefone" | "cargo" | "ativo">>
    ): Promise<UsuarioPublico | undefined> {
        return db.transaction(async (trx) => {
            const [atualizado] = await trx<IUsuario>("usuarios")
                .where({ id })
                .update({ ...dados, atualizado_em: trx.fn.now() as unknown as Date })
                .returning([...CAMPOS_PUBLICOS])

            if (atualizado?.cargo === "cliente") {
                await vincularFichaCliente(trx, atualizado, false)
            }

            return atualizado
        })
    }

    // Há registros que dependem deste usuário? (o banco os apagaria em cascata)
    async temVinculos(id: string): Promise<boolean> {
        const vinculos = await Promise.all(
            ["agendamentos", "comandas", "fichas_anamnese"].map((tabela) =>
                db(tabela).where({ profissional_id: id }).first("id")
            )
        )
        return vinculos.some(Boolean)
    }

    async delete(id: string): Promise<UsuarioPublico | undefined> {
        const [removido] = await db<IUsuario>("usuarios").where({ id }).delete().returning([...CAMPOS_PUBLICOS])
        return removido
    }

    // Cria o login (usuarios, cargo "cliente") e a ficha em clientes na mesma transação.
    // Se a recepção já tinha cadastrado uma ficha com esse e-mail, ela é vinculada ao login.
    async createCliente(dados: ICriarUsuarioDTO & { telefone: string }): Promise<UsuarioPublico> {
        return db.transaction(async (trx) => {
            const [usuarioCriado] = await trx<IUsuario>("usuarios")
                .insert({ ...dados, cargo: "cliente" })
                .returning([...CAMPOS_PUBLICOS])

            if (!usuarioCriado) {
                throw new Error("O banco não retornou usuário cadastrado")
            }

            await vincularFichaCliente(trx, { ...usuarioCriado, telefone: dados.telefone }, true)

            return usuarioCriado
        })
    }
}

export const usuarioRepository = new UsuarioRepository()
