import express from "express"
import cors from "cors"
import "dotenv/config"
import { authRoutes } from "./routes/autenticacao.route"
import { usuariosRoutes } from "./routes/usuario.route"
import { clientesRouter } from "./routes/cliente.route"
import { servicosRoutes } from "./routes/servico.route"
import { estoqueRoutes } from "./routes/estoque.route"
import { agendamentosRoutes } from "./routes/agendamento.route"
import { anamnesesRoutes } from "./routes/anamnese.route"
import { comandasRoutes } from "./routes/comanda.route"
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

// Rotas Protegidas 
app.use("/clientes", ensureAuth, clientesRouter)
app.use("/servicos", servicosRoutes)
app.use("/estoque", ensureAuth, estoqueRoutes)
app.use("/agendamentos", ensureAuth, agendamentosRoutes)
app.use("/anamneses", ensureAuth, anamnesesRoutes)
app.use("/comandas", ensureAuth, comandasRoutes)

app.listen(port, () => {
    console.log(`API RODANDO EM http://localhost:${port}`)
})