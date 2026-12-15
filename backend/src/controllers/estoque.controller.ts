import { Request, Response } from "express"
import { estoqueService, validarProduto } from "../services/estoque.service"
import { CreateEstoqueRepoDTO } from "../types/estoque"
import { responderErro } from "../errors/responder-erro"

class EstoqueController {
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const dados = validarProduto(req.body ?? {}, false) as CreateEstoqueRepoDTO
      return res.status(201).json(await estoqueService.create(dados))
    } catch (error) {
      return responderErro(res, error, "Erro ao cadastrar item no estoque")
    }
  }

  async getAll(req: Request, res: Response): Promise<Response> {
    try {
      return res.status(200).json(await estoqueService.getAll())
    } catch (error) {
      return responderErro(res, error, "Erro ao buscar itens do estoque")
    }
  }

  async update(req: Request, res: Response): Promise<Response> {
    try {
      const dados = validarProduto(req.body ?? {}, true)
      return res.status(200).json(await estoqueService.update(String(req.params.id), dados))
    } catch (error) {
      return responderErro(res, error, "Erro ao atualizar item do estoque")
    }
  }

  async delete(req: Request, res: Response): Promise<Response> {
    try {
      await estoqueService.delete(String(req.params.id))
      return res.status(204).send()
    } catch (error) {
      return responderErro(res, error, "Erro ao remover item do estoque")
    }
  }
}

export const estoqueController = new EstoqueController()
