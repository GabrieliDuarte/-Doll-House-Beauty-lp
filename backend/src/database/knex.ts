import 'dotenv/config'
import knex from 'knex'

export const db = knex({
    client: 'pg',
    connection: {
        host: process.env.PGHOST!,
        port: Number(process.env.PGPORT),
        user: process.env.PGUSER!,
        password: process.env.PGPASSWORD!,
        database: process.env.PGDATABASE!,
    },
    debug: true
})

