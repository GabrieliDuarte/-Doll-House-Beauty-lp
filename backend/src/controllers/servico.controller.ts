import { Request, Response } from "express"
import { servicoService, validarServico } from "../services/servico.service"
import { CriarServico } from "../repositories/servico.repository"
import { responderErro } from "../errors/responder-erro"

class ServicosController {
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const dados = validarServico(req.body ?? {}, false) as CriarServico
      const servico = await servicoService.create(dados)
      return res.status(201).json(servico)
    } catch (error) {
      return responderErro(res, error, "Erro ao cadastrar serviço")
    }
  }

  async getAll(req: Request, res: Response): Promise<Response> {
    try {
      const servicos = await servicoService.getAll()
      return res.status(200).json(servicos)
    } catch (error) {
      return responderErro(res, error, "Erro ao buscar serviços")
    }
  }

  async update(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id)
      const dados = validarServico(req.body ?? {}, true)
      const servicoAtualizado = await servicoService.update(id, dados)
      return res.status(200).json(servicoAtualizado)
    } catch (error) {
      return responderErro(res, error, "Erro ao atualizar serviço")
    }
  }

  async delete(req: Request, res: Response): Promise<Response> {
    try {
      await servicoService.delete(String(req.params.id))
      return res.status(204).send()
    } catch (error) {
      return responderErro(res, error, "Erro ao deletar serviço")
    }
  }
}

export const servicosController = new ServicosController()
