import { Request, Response } from "express"
import { comandaService } from "../services/comanda.service"

import { METODOS_PAGAMENTO } from "../config/financeiro"

const METODOS_VALIDOS: readonly string[] = METODOS_PAGAMENTO
const STATUS_VALIDOS = ["aberta", "paga", "cancelada"]

class ComandasController {
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const {
        cliente_id,
        profissional_id,
        valor_total,
        metodo_pagamento,
        status,
        valor_comissao,
      } = req.body

      if (!cliente_id || !profissional_id || valor_total === undefined || !metodo_pagamento) {
        return res.status(400).json({
          error: "cliente_id, profissional_id, valor_total e metodo_pagamento são obrigatórios.",
        })
      }

      if (!METODOS_VALIDOS.includes(metodo_pagamento)) {
        return res.status(400).json({
          error: "Método de pagamento inválido. Use: pix, cartao_credito, cartao_debito ou dinheiro.",
        })
      }

      if (status && !STATUS_VALIDOS.includes(status)) {
        return res.status(400).json({
          error: "Status inválido. Use: aberta, paga ou cancelada.",
        })
      }

      const comanda = await comandaService.create({
        cliente_id,
        profissional_id,
        valor_total,
        metodo_pagamento,
        status,
        valor_comissao,
      })

      return res.status(201).json(comanda)
    } catch (error: any) {
      if (error?.code === "23503") {
        return res.status(400).json({
          error: "Cliente ou profissional informado não existe.",
        })
      }
      console.error(error)
      return res.status(500).json({ error: "Erro ao criar comanda" })
    }
  }

  async getAll(req: Request, res: Response): Promise<Response> {
    try {
      const comandas = await comandaService.getAll()
      return res.status(200).json(comandas)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao buscar comandas" })
    }
  }

  async update(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const existente = await comandaService.getById(id)

      if (!existente) {
        return res.status(404).json({ error: "Comanda não encontrada." })
      }

      if (req.body.metodo_pagamento && !METODOS_VALIDOS.includes(req.body.metodo_pagamento)) {
        return res.status(400).json({
          error: "Método de pagamento inválido. Use: pix, cartao_credito, cartao_debito ou dinheiro.",
        })
      }

      if (req.body.status && !STATUS_VALIDOS.includes(req.body.status)) {
        return res.status(400).json({
          error: "Status inválido. Use: aberta, paga ou cancelada.",
        })
      }

      const atualizada = await comandaService.update(id, req.body)
      return res.status(200).json(atualizada)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao atualizar comanda" })
    }
  }

  async delete(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const deletada = await comandaService.delete(id)

      if (!deletada) {
        return res.status(404).json({ error: "Comanda não encontrada." })
      }

      return res.status(204).send()
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao deletar comanda" })
    }
  }
}

export const comandasController = new ComandasController()