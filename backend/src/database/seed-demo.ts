import "dotenv/config"
import { db } from "./knex"
import { hashSenha } from "../services/credenciais"

// Dados de demonstração: procedimentos e especialistas (idempotente).
// Uso: npm run db:seed:demo

const SERVICOS = [
    { nome: "Corte & Escova", descricao: "Corte personalizado com finalização em escova modelada.", preco: 180, duracao_minutos: 90 },
    { nome: "Coloração Completa", descricao: "Coloração global com produtos profissionais e tratamento pós-química.", preco: 350, duracao_minutos: 120 },
    { nome: "Hidratação Profunda", descricao: "Tratamento de reconstrução e brilho para fios ressecados.", preco: 150, duracao_minutos: 60 },
    { nome: "Manicure & Pedicure", descricao: "Cuidado completo das unhas com esmaltação tradicional.", preco: 90, duracao_minutos: 60 },
    { nome: "Design de Sobrancelhas", descricao: "Mapeamento facial e design com pinça ou linha.", preco: 70, duracao_minutos: 30 },
    { nome: "Maquiagem Social", descricao: "Maquiagem para eventos com acabamento de longa duração.", preco: 220, duracao_minutos: 60 },
    { nome: "Penteado de Noiva", descricao: "Penteado exclusivo com prova e fixação para o grande dia.", preco: 450, duracao_minutos: 120 },
]

const PROFISSIONAIS = [
    { nome: "Camila Rocha", email: "camila@dollhouse.com", telefone: "48999990001" },
    { nome: "Juliana Alves", email: "juliana@dollhouse.com", telefone: "48999990002" },
]

const PRODUTOS = [
    { nome: "Máscara de Hidratação 1kg", categoria: "interno", quantidade: 6, quantidade_minima: 2, preco_unitario: 89.9 },
    { nome: "Shampoo Profissional 1L", categoria: "interno", quantidade: 1, quantidade_minima: 3, preco_unitario: 64.5 },
    { nome: "Óleo Reparador 60ml", categoria: "revenda", quantidade: 12, quantidade_minima: 4, preco_unitario: 79 },
    { nome: "Kit Home Care Brilho", categoria: "revenda", quantidade: 5, quantidade_minima: 2, preco_unitario: 159 },
]

async function seedDemo() {
    for (const servico of SERVICOS) {
        const existe = await db("servicos").where({ nome: servico.nome }).first()
        if (!existe) {
            await db("servicos").insert(servico)
            console.log(`✔ Serviço: ${servico.nome}`)
        }
    }

    const senha = process.env.DEMO_SENHA_PROFISSIONAL || "profissional123"
    const senha_hash = await hashSenha(senha)

    for (const profissional of PROFISSIONAIS) {
        const existe = await db("usuarios").where({ email: profissional.email }).first()
        if (!existe) {
            await db("usuarios").insert({ ...profissional, senha_hash, cargo: "profissional", ativo: true })
            console.log(`✔ Profissional: ${profissional.nome} (${profissional.email})`)
        }
    }

    for (const produto of PRODUTOS) {
        const existe = await db("estoque").where({ nome: produto.nome }).first()
        if (!existe) {
            await db("estoque").insert(produto)
            console.log(`✔ Produto: ${produto.nome}`)
        }
    }

    console.log("✔ Dados de demonstração prontos.")
}

seedDemo()
    .catch((error) => {
        console.error("Erro ao executar seed de demonstração:", error.message)
        process.exitCode = 1
    })
    .finally(() => db.destroy())
