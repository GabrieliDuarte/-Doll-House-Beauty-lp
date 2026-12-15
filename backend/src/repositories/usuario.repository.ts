import { Knex } from "knex"
import { db } from "../database/knex"
import { AtualizarUsuario, ICriarUsuarioDTO, IUsuario, UsuarioPublico } from "../types/user"

const CAMPOS_PUBLICOS = ["id", "nome", "email", "cargo", "telefone", "ativo", "criado_em", "atualizado_em"]

async function vincularFichaCliente(
    trx: Knex.Transaction,
    usuario: Pick<IUsuario, "id" | "nome" | "email" | "telefone">,
    atualizarDados: boolean
): Promise<void> {
    const ficha = await trx("clientes").where({ usuario_id: usuario.id }).orWhere({ email: usuario.email }).first("id")

    if (!ficha) {
        await trx("clientes").insert({
            usuario_id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            telefone: usuario.telefone || "Não informado",
        })
        return
    }

    await trx("clientes")
        .where({ id: ficha.id })
        .update({
            usuario_id: usuario.id,
            ...(atualizarDados && { nome: usuario.nome, telefone: usuario.telefone, atualizado_em: trx.fn.now() }),
        })
}

class UsuarioRepository {
    async getAll(): Promise<UsuarioPublico[]> {
        return db("usuarios").select(CAMPOS_PUBLICOS).orderBy("nome", "asc")
    }

    async getProfissionaisAtivos(): Promise<Pick<IUsuario, "id" | "nome">[]> {
        return db("usuarios").where({ cargo: "profissional", ativo: true }).select("id", "nome").orderBy("nome", "asc")
    }

    async getByEmail(email: string): Promise<IUsuario | undefined> {
        return db<IUsuario>("usuarios").where({ email }).first()
    }

    async create(dados: ICriarUsuarioDTO): Promise<UsuarioPublico> {
        const [criado] = await db("usuarios").insert(dados).returning(CAMPOS_PUBLICOS)
        return criado
    }

    async createCliente(dados: ICriarUsuarioDTO & { telefone: string }): Promise<UsuarioPublico> {
        return db.transaction(async (trx) => {
            const [criado] = await trx("usuarios").insert({ ...dados, cargo: "cliente" }).returning(CAMPOS_PUBLICOS)
            await vincularFichaCliente(trx, { ...criado, telefone: dados.telefone }, true)
            return criado
        })
    }

    async update(id: string, dados: AtualizarUsuario): Promise<UsuarioPublico | undefined> {
        return db.transaction(async (trx) => {
            const [atualizado] = await trx("usuarios")
                .where({ id })
                .update({ ...dados, atualizado_em: trx.fn.now() })
                .returning(CAMPOS_PUBLICOS)

            if (atualizado?.cargo === "cliente") {
                await vincularFichaCliente(trx, atualizado, false)
            }

            return atualizado
        })
    }

    async temVinculos(id: string): Promise<boolean> {
        const vinculos = await Promise.all(
            ["agendamentos", "comandas", "fichas_anamnese"].map((tabela) =>
                db(tabela).where({ profissional_id: id }).first("id")
            )
        )
        return vinculos.some(Boolean)
    }

    async delete(id: string): Promise<UsuarioPublico | undefined> {
        const [removido] = await db("usuarios").where({ id }).delete().returning(CAMPOS_PUBLICOS)
        return removido
    }
}

export const usuarioRepository = new UsuarioRepository()
