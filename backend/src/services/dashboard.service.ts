import { db } from "../database/knex"
import { intervaloDoDia, montarDataHora, partesNoFusoDoSalao } from "../config/agenda"

class DashboardService {
    async resumo() {
        const { data: hoje } = partesNoFusoDoSalao(new Date())
        const { de: inicioHoje, ate: fimHoje } = intervaloDoDia(hoje)
        const inicioMes = montarDataHora(`${hoje.slice(0, 7)}-01`, "00:00")

        const [servicos, estoque, agendamentos, faturamento, usuarios] = await Promise.all([
            db("servicos").first(db.raw("count(*) as total"), db.raw("count(*) filter (where ativo) as ativos")),
            db("estoque").first(
                db.raw("count(*) as total"),
                db.raw("count(*) filter (where ativo) as ativos"),
                db.raw("count(*) filter (where ativo and quantidade <= quantidade_minima) as baixo")
            ),
            db("agendamentos").first(
                db.raw("count(*) as total"),
                db.raw("count(*) filter (where status <> 'cancelado' and data_hora >= ? and data_hora < ?) as hoje", [inicioHoje, fimHoje]),
                db.raw("count(*) filter (where status in ('pendente', 'confirmado') and data_hora > now()) as futuros")
            ),
            db("comandas")
                .where("status", "paga")
                .where("criado_em", ">=", inicioMes)
                .first(db.raw("coalesce(sum(valor_total), 0) as mes"), db.raw("count(*) as atendimentos")),
            db("usuarios").first(
                db.raw("count(*) as total"),
                db.raw("count(*) filter (where cargo <> 'cliente') as equipe"),
                db.raw("count(*) filter (where cargo = 'profissional' and ativo) as profissionais"),
                db.raw("count(*) filter (where cargo = 'cliente') as clientes")
            ),
        ])

        return {
            servicos,
            estoque,
            agendamentos,
            faturamento: { mes: faturamento.mes, atendimentosMes: faturamento.atendimentos },
            usuarios,
        }
    }
}

export const dashboardService = new DashboardService()
