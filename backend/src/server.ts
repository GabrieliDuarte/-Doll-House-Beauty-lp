import express from 'express'
import 'dotenv/config'

const app = express()
const port = process.env.PORT || 5000

app.use(express.json())

app.get('/', (_req, res) => {
    res.json({ message: "API Doll House Beauty Funcionando! 💅✨" })
})

app.listen(port, () => {
    console.log(`API RODANDO EM http://localhost:${port}`)
})