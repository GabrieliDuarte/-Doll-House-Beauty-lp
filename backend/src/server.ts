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
import { dashboardRoutes } from "./routes/dashboard.route"
import { ensureAuth, ensureRole } from "./middleware/autenticacao"
import { CARGOS_EQUIPE } from "./types/user"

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
const somenteEquipe = [ensureAuth, ensureRole(...CARGOS_EQUIPE)]

app.use("/clientes", ...somenteEquipe, clientesRouter)
app.use("/servicos", servicosRoutes) // GET público; escrita só admin (ver servico.route.ts)
app.use("/estoque", ...somenteEquipe, estoqueRoutes)
app.use("/agendamentos", agendamentosRoutes) // permissões por rota (ver agendamento.route.ts)
app.use("/anamneses", ...somenteEquipe, anamnesesRoutes)
app.use("/comandas", ...somenteEquipe, comandasRoutes)
app.use("/dashboard", ...somenteEquipe, dashboardRoutes)

app.listen(port, () => {
    console.log(`API RODANDO EM http://localhost:${port}`)
})