import { Response } from "express"
import { agendamentoService, validarStatus } from "../services/agendamento.service"
import { AuthReq } from "../middleware/autenticacao"
import { responderErro } from "../errors/app-error"

class AgendamentosController {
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

    async meus(req: AuthReq, res: Response): Promise<Response> {
        try {
            const agendamentos = await agendamentoService.listarDoUsuarioCliente(req.user!.id)
            return res.status(200).json(agendamentos)
        } catch (error) {
            return responderErro(res, error, "Erro ao buscar seus agendamentos")
        }
    }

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

    async create(req: AuthReq, res: Response): Promise<Response> {
        try {
            const { cliente_id, profissional_id, servico_id, servico_ids, data_hora, status, observacoes } = req.body ?? {}
            const ids: unknown = servico_ids ?? (servico_id ? [servico_id] : [])

            if (!profissional_id || !data_hora || !Array.isArray(ids) || ids.length === 0) {
                return res.status(400).json({ error: "profissional_id, servico_ids e data_hora são obrigatórios." })
            }

            validarStatus(status)
            const ehCliente = req.user!.cargo === "cliente"

            const agendamento = await agendamentoService.create(
                {
                    cliente_id,
                    profissional_id,
                    servico_ids: ids.map(String),
                    data_hora,
                    status: ehCliente ? undefined : status,
                    observacoes,
                },
                req.user!
            )
            return res.status(201).json(agendamento)
        } catch (error) {
            return responderErro(res, error, "Erro ao criar agendamento")
        }
    }

    async cancelar(req: AuthReq, res: Response): Promise<Response> {
        try {
            const agendamento = await agendamentoService.cancelar(String(req.params.id), req.user!)
            return res.status(200).json(agendamento)
        } catch (error) {
            return responderErro(res, error, "Erro ao cancelar agendamento")
        }
    }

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
            const agendamento = await agendamentoService.update(String(req.params.id), req.body ?? {})
            return res.status(200).json(agendamento)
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
