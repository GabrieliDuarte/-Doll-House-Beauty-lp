import "dotenv/config"
import knex from "knex"
import { types } from "pg"

types.setTypeParser(1700, parseFloat)
types.setTypeParser(20, (valor) => parseInt(valor, 10))

export const db = knex({
    client: "pg",
    connection: {
        host: process.env.PGHOST!,
        port: Number(process.env.PGPORT),
        user: process.env.PGUSER!,
        password: process.env.PGPASSWORD!,
        database: process.env.PGDATABASE!,
    },
    debug: process.env.KNEX_DEBUG === "true",
})
