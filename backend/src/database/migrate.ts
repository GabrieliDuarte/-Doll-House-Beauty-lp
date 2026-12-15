import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { db } from "./knex"

// Executa, em ordem alfabética, todos os arquivos .sql de ./migrations.
// As migrations são escritas de forma idempotente.
async function migrate() {
    const dir = path.join(__dirname, "migrations")
    const arquivos = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()

    for (const arquivo of arquivos) {
        const sql = await readFile(path.join(dir, arquivo), "utf-8")
        await db.raw(sql)
        console.log(`✔ Migration aplicada: ${arquivo}`)
    }
}

migrate()
    .catch((error) => {
        console.error("Erro ao aplicar migrations:", error.message)
        process.exitCode = 1
    })
    .finally(() => db.destroy())
