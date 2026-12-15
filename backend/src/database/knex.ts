import 'dotenv/config'
import knex from 'knex'
import { types } from 'pg'

// DECIMAL (1700) e COUNT/BIGINT (20) chegam como string no driver pg.
// Convertendo aqui, toda a API já devolve números (valores e contagens do salão
// são pequenos, sem risco de perda de precisão).
types.setTypeParser(1700, parseFloat)
types.setTypeParser(20, (valor) => parseInt(valor, 10))

export const db = knex({
    client: 'pg',
    connection: {
        host: process.env.PGHOST!,
        port: Number(process.env.PGPORT),
        user: process.env.PGUSER!,
        password: process.env.PGPASSWORD!,
        database: process.env.PGDATABASE!,
    },
    // Log de queries só quando pedido: ele inclui dados sensíveis (ex.: senha_hash)
    debug: process.env.KNEX_DEBUG === 'true',
})
