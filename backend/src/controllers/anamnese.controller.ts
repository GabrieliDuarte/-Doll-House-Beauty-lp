import { Request, Response } from "express"
import { anamneseService } from "../services/anamnese.service"

class AnamnesesController {
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const {
        cliente_id,
        profissional_id,
        alergias,
        historico_quimico,
        condicao_couro_cabeludo,
        observacoes,
      } = req.body

      if (!cliente_id || !profissional_id) {
        return res.status(400).json({
          error: "cliente_id e profissional_id são obrigatórios.",
        })
      }

      const ficha = await anamneseService.create({
        cliente_id,
        profissional_id,
        alergias,
        historico_quimico,
        condicao_couro_cabeludo,
        observacoes,
      })

      return res.status(201).json(ficha)
    } catch (error: any) {
      if (error?.code === "23503") {
        return res.status(400).json({
          error: "Cliente ou profissional informado não existe.",
        })
      }
      console.error(error)
      return res.status(500).json({ error: "Erro ao criar ficha de anamnese" })
    }
  }

  async getAll(req: Request, res: Response): Promise<Response> {
    try {
      const fichas = await anamneseService.getAll()
      return res.status(200).json(fichas)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao buscar fichas de anamnese" })
    }
  }

  async getByCliente(req: Request, res: Response): Promise<Response> {
    try {
      const clienteId = String(req.params.cliente_id)
      const fichas = await anamneseService.getByClienteId(clienteId)
      return res.status(200).json(fichas)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao buscar anamneses do cliente" })
    }
  }

  async update(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const existente = await anamneseService.getById(id)

      if (!existente) {
        return res.status(404).json({ error: "Ficha de anamnese não encontrada." })
      }

      const atualizada = await anamneseService.update(id, req.body)
      return res.status(200).json(atualizada)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao atualizar ficha de anamnese" })
    }
  }

  async delete(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const deletada = await anamneseService.delete(id)

      if (!deletada) {
        return res.status(404).json({ error: "Ficha de anamnese não encontrada." })
      }

      return res.status(204).send()
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao deletar ficha de anamnese" })
    }
  }
}

export const anamnesesController = new AnamnesesController()