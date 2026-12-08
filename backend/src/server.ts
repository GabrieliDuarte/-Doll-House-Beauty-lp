import express from "express"
import cors from "cors"
import "dotenv/config"
import { authRoutes } from "./routes/autenticacao.route"
import { usuariosRoutes } from "./routes/usuario.route"
import { clientesRouter } from "./routes/cliente.route"
import { ensureAuth } from "./middleware/autenticacao"

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json()) 

app.get("/", (_req, res) => {
    res.json({ message: "API Doll House Beauty Funcionando!" })
})

// Rotas de Autenticação e Cadastro
app.use("/auth", authRoutes)
app.use("/usuarios", usuariosRoutes)

// Rotas Protegidas (Exigem Token JWT)
app.use("/clientes", ensureAuth, clientesRouter)

app.listen(port, () => {
    console.log(`API RODANDO EM http://localhost:${port}`)
})