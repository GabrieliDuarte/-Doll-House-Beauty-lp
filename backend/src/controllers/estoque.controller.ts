import { Request, Response } from "express"
import { estoqueService } from "../services/estoque.service"

const CATEGORIAS_VALIDAS = ["interno", "revenda"]

class EstoqueController {
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { nome, categoria, quantidade, quantidade_minima, preco_unitario } = req.body

      if (!nome || !categoria || preco_unitario === undefined) {
        return res.status(400).json({
          error: "Nome, categoria e preço unitário são obrigatórios.",
        })
      }

      if (!CATEGORIAS_VALIDAS.includes(categoria)) {
        return res.status(400).json({
          error: "Categoria inválida. Use 'interno' ou 'revenda'.",
        })
      }

      const item = await estoqueService.create({
        nome,
        categoria,
        quantidade,
        quantidade_minima,
        preco_unitario,
      })

      return res.status(201).json(item)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao cadastrar item no estoque" })
    }
  }

  async getAll(req: Request, res: Response): Promise<Response> {
    try {
      const itens = await estoqueService.getAll()
      return res.status(200).json(itens)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao buscar itens do estoque" })
    }
  }

  async update(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const existente = await estoqueService.getById(id)

      if (!existente) {
        return res.status(404).json({ error: "Item de estoque não encontrado." })
      }

      if (req.body.categoria && !CATEGORIAS_VALIDAS.includes(req.body.categoria)) {
        return res.status(400).json({
          error: "Categoria inválida. Use 'interno' ou 'revenda'.",
        })
      }

      const atualizado = await estoqueService.update(id, req.body)
      return res.status(200).json(atualizado)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao atualizar item do estoque" })
    }
  }

  async delete(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const deletado = await estoqueService.delete(id)

      if (!deletado) {
        return res.status(404).json({ error: "Item de estoque não encontrado." })
      }

      return res.status(204).send()
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao remover item do estoque" })
    }
  }
}

export const estoqueController = new EstoqueController()