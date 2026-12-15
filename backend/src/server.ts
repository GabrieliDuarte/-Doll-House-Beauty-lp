import express from "express"
import cors from "cors"
import "dotenv/config"
import { authRoutes } from "./routes/autenticacao.route"
import { usuariosRoutes } from "./routes/usuario.route"
import { clientesRoutes } from "./routes/cliente.route"
import { servicosRoutes } from "./routes/servico.route"
import { estoqueRoutes } from "./routes/estoque.route"
import { agendamentosRoutes } from "./routes/agendamento.route"
import { anamnesesRoutes } from "./routes/anamnese.route"
import { comandasRoutes } from "./routes/comanda.route"
import { dashboardRoutes } from "./routes/dashboard.route"

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get("/", (_req, res) => {
    res.json({ message: "API Doll House Beauty Funcionando!" })
})

app.use("/auth", authRoutes)
app.use("/usuarios", usuariosRoutes)
app.use("/clientes", clientesRoutes)
app.use("/servicos", servicosRoutes)
app.use("/estoque", estoqueRoutes)
app.use("/agendamentos", agendamentosRoutes)
app.use("/anamneses", anamnesesRoutes)
app.use("/comandas", comandasRoutes)
app.use("/dashboard", dashboardRoutes)

app.listen(port, () => {
    console.log(`API RODANDO EM http://localhost:${port}`)
})
