import "dotenv/config"
import { db } from "./knex"
import { hashSenha, normalizarEmail, validarSenha } from "../services/credenciais"

// Garante o administrador fixo do sistema (pode rodar quantas vezes quiser).
// Credenciais vêm do .env (ADMIN_NOME, ADMIN_EMAIL, ADMIN_SENHA).
// Se o admin já existe, a senha e o nome são atualizados para os do .env,
// e ele volta a ser admin ativo — serve também para recuperar o acesso.
async function seed() {
    const nome = process.env.ADMIN_NOME || "Administrador"
    const email = normalizarEmail(process.env.ADMIN_EMAIL || "admin@dollhouse.com")
    const senha = process.env.ADMIN_SENHA || "admin123"

    validarSenha(senha) // ADMIN_SENHA segue a mesma regra de senha do sistema
    const senha_hash = await hashSenha(senha)
    const existente = await db("usuarios").where({ email }).first("id")

    if (existente) {
        await db("usuarios")
            .where({ id: existente.id })
            .update({ nome, senha_hash, cargo: "admin", ativo: true, atualizado_em: db.fn.now() })
        console.log(`✔ Admin atualizado: ${email} (senha redefinida conforme o .env)`)
    } else {
        await db("usuarios").insert({ nome, email, senha_hash, cargo: "admin", ativo: true })
        console.log(`✔ Admin criado: ${email}`)
    }

    if (!process.env.ADMIN_SENHA) {
        console.warn("⚠ Usando a senha padrão (admin123). Defina ADMIN_SENHA no .env.")
    }
}

seed()
    .catch((error) => {
        console.error("Erro ao executar seed:", error.message)
        process.exitCode = 1
    })
    .finally(() => db.destroy())
