import { Response } from "express"
import { agendamentoService } from "../services/agendamento.service"
import { AuthReq } from "../middleware/autenticacao"
import { responderErro } from "../errors/responder-erro"

import { STATUS_AGENDAMENTO } from "../types/agendamento"

const MENSAGEM_STATUS = `Status inválido. Use: ${STATUS_AGENDAMENTO.join(", ")}.`
const statusValido = (status: unknown) => STATUS_AGENDAMENTO.includes(status as never)

class AgendamentosController {
  // GET /agendamentos/disponibilidade?profissional_id=&data=AAAA-MM-DD&duracao=60
  async disponibilidade(req: AuthReq, res: Response): Promise<Response> {
    try {
      const profissional_id = String(req.query.profissional_id ?? "")
      const data = String(req.query.data ?? "")
      const duracao = Math.min(Math.max(Number(req.query.duracao) || 30, 15), 600)

      if (!profissional_id || !data) {
        return res.status(400).json({ error: "profissional_id e data são obrigatórios." })
      }

      const horarios = await agendamentoService.disponibilidade(profissional_id, data, duracao)
      return res.status(200).json({ data, duracao, horarios })
    } catch (error) {
      return responderErro(res, error, "Erro ao consultar horários disponíveis")
    }
  }

  // GET /agendamentos/meus — cliente logado
  async meus(req: AuthReq, res: Response): Promise<Response> {
    try {
      const agendamentos = await agendamentoService.listarDoUsuarioCliente(req.user!.id)
      return res.status(200).json(agendamentos)
    } catch (error) {
      return responderErro(res, error, "Erro ao buscar seus agendamentos")
    }
  }

  async create(req: AuthReq, res: Response): Promise<Response> {
    try {
      const { cliente_id, profissional_id, servico_id, servico_ids, data_hora, status, observacoes } = req.body

      // Aceita servico_ids (vários) ou servico_id (formato antigo, um só)
      const ids: unknown = servico_ids ?? (servico_id ? [servico_id] : [])

      if (!profissional_id || !data_hora || !Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({
          error: "profissional_id, servico_ids e data_hora são obrigatórios.",
        })
      }

      if (status && !statusValido(status)) {
        return res.status(400).json({ error: MENSAGEM_STATUS })
      }

      const agendamento = await agendamentoService.create(
        {
          cliente_id,
          profissional_id,
          servico_ids: ids.map(String),
          data_hora,
          // Cliente não escolhe o status do próprio agendamento
          status: req.user!.cargo === "cliente" ? undefined : status,
          observacoes,
        },
        req.user!
      )

      return res.status(201).json(agendamento)
    } catch (error) {
      return responderErro(res, error, "Erro ao criar agendamento")
    }
  }

  // GET /agendamentos?profissional_id=&de=&ate= — equipe
  async getAll(req: AuthReq, res: Response): Promise<Response> {
    try {
      const { profissional_id, de, ate } = req.query
      const agendamentos = await agendamentoService.listar({
        profissional_id: profissional_id ? String(profissional_id) : undefined,
        de: de ? new Date(String(de)) : undefined,
        ate: ate ? new Date(String(ate)) : undefined,
      })
      return res.status(200).json(agendamentos)
    } catch (error) {
      return responderErro(res, error, "Erro ao buscar agendamentos")
    }
  }

  // PATCH /agendamentos/:id/cancelar — cliente (só os próprios) ou equipe
  async cancelar(req: AuthReq, res: Response): Promise<Response> {
    try {
      const agendamento = await agendamentoService.cancelar(String(req.params.id), req.user!)
      return res.status(200).json(agendamento)
    } catch (error) {
      return responderErro(res, error, "Erro ao cancelar agendamento")
    }
  }

  // PATCH /agendamentos/:id/concluir — equipe; body: { metodo_pagamento }
  async concluir(req: AuthReq, res: Response): Promise<Response> {
    try {
      const resultado = await agendamentoService.concluir(String(req.params.id), req.body?.metodo_pagamento)
      return res.status(200).json(resultado)
    } catch (error) {
      return responderErro(res, error, "Erro ao concluir agendamento")
    }
  }

  async update(req: AuthReq, res: Response): Promise<Response> {
    try {
      if (req.body.status && !statusValido(req.body.status)) {
        return res.status(400).json({ error: MENSAGEM_STATUS })
      }

      // update ... returning já devolve 404 se o agendamento não existir
      const atualizado = await agendamentoService.update(String(req.params.id), req.body)
      return res.status(200).json(atualizado)
    } catch (error) {
      return responderErro(res, error, "Erro ao atualizar agendamento")
    }
  }

  async delete(req: AuthReq, res: Response): Promise<Response> {
    try {
      await agendamentoService.delete(String(req.params.id))
      return res.status(204).send()
    } catch (error) {
      return responderErro(res, error, "Erro ao deletar agendamento")
    }
  }
}

export const agendamentosController = new AgendamentosController()
