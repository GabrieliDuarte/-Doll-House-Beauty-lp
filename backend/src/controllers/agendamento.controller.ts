import { Request, Response } from "express"
import { agendamentoService } from "../services/agendamento.service"

const STATUS_VALIDOS = ["pendente", "confirmado", "concluido", "cancelado"]

class AgendamentosController {
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { cliente_id, profissional_id, servico_id, data_hora, status, observacoes } = req.body

      if (!cliente_id || !profissional_id || !servico_id || !data_hora) {
        return res.status(400).json({
          error: "cliente_id, profissional_id, servico_id e data_hora são obrigatórios.",
        })
      }

      if (status && !STATUS_VALIDOS.includes(status)) {
        return res.status(400).json({
          error: "Status inválido. Use: pendente, confirmado, concluido ou cancelado.",
        })
      }

      const agendamento = await agendamentoService.create({
        cliente_id,
        profissional_id,
        servico_id,
        data_hora,
        status,
        observacoes,
      })

      return res.status(201).json(agendamento)
    } catch (error: any) {
      if (error?.code === "23503") {
        return res.status(400).json({
          error: "Cliente, profissional ou serviço informado não existe.",
        })
      }
      console.error(error)
      return res.status(500).json({ error: "Erro ao criar agendamento" })
    }
  }

  async getAll(req: Request, res: Response): Promise<Response> {
    try {
      const agendamentos = await agendamentoService.getAll()
      return res.status(200).json(agendamentos)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao buscar agendamentos" })
    }
  }

  async update(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const existente = await agendamentoService.getById(id)

      if (!existente) {
        return res.status(404).json({ error: "Agendamento não encontrado." })
      }

      if (req.body.status && !STATUS_VALIDOS.includes(req.body.status)) {
        return res.status(400).json({
          error: "Status inválido. Use: pendente, confirmado, concluido ou cancelado.",
        })
      }

      const atualizado = await agendamentoService.update(id, req.body)
      return res.status(200).json(atualizado)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao atualizar agendamento" })
    }
  }

  async delete(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const deletado = await agendamentoService.delete(id)

      if (!deletado) {
        return res.status(404).json({ error: "Agendamento não encontrado." })
      }

      return res.status(204).send()
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao deletar agendamento" })
    }
  }
}

export const agendamentosController = new AgendamentosController()