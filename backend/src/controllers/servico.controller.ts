import { Request, Response } from "express"
import { servicoService } from "../services/servico.service"

class ServicosController {
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { nome, descricao, preco, duracao_minutos } = req.body

      if (!nome || preco === undefined || !duracao_minutos) {
        return res.status(400).json({ error: "Nome, preço e duração em minutos são obrigatórios." })
      }

      const servico = await servicoService.create({ nome, descricao, preco, duracao_minutos })
      return res.status(201).json(servico)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao cadastrar serviço" })
    }
  }

  async getAll(req: Request, res: Response): Promise<Response> {
    try {
      const servicos = await servicoService.getAll()
      return res.status(200).json(servicos)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao buscar serviços" })
    }
  }

  async update(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const servicoExistente = await servicoService.getById(id)

      if (!servicoExistente) {
        return res.status(404).json({ error: "Serviço não encontrado." })
      }

      const servicoAtualizado = await servicoService.update(id, req.body)
      return res.status(200).json(servicoAtualizado)
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao atualizar serviço" })
    }
  }

  async delete(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const deletado = await servicoService.delete(id)

      if (!deletado) {
        return res.status(404).json({ error: "Serviço não encontrado." })
      }

      return res.status(204).send()
    } catch (error) {
      console.error(error)
      return res.status(500).json({ error: "Erro ao deletar serviço" })
    }
  }
}

export const servicosController = new ServicosController()