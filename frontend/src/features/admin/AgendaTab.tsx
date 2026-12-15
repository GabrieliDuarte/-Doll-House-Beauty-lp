import { useMemo, useState } from "react"
import { Modal } from "../../components/Modal"
import { ui } from "../../components/ui"
import { getApiErrorMessage } from "../../lib/api"
import { formatarDataHoraCurta, formatarMoeda, montarChave, montarDataHora } from "../../lib/format"
import { useCancelarAgendamento, useProfissionais } from "../agendamentos/api"
import { CalendarioMensal } from "../agendamentos/Calendario"
import { PainelDia } from "../agendamentos/PainelDia"
import { agruparPorDia, emAberto, useDiaSelecionado } from "../agendamentos/utils"
import type { Agendamento, MesAno } from "../agendamentos/tipos"
import { useAuth } from "../auth/sessao"
import { useAgendaGeral, useConcluirAgendamento } from "./api"
import type { MetodoPagamento } from "./tipos"

const METODOS: Record<MetodoPagamento, string> = {
  pix: "PIX",
  cartao_credito: "Cartão de crédito",
  cartao_debito: "Cartão de débito",
  dinheiro: "Dinheiro",
}

function intervaloDoMes({ ano, mes }: MesAno) {
  const proximo = new Date(ano, mes + 1, 1)
  return {
    de: montarDataHora(montarChave(ano, mes, 1), "00:00"),
    ate: montarDataHora(montarChave(proximo.getFullYear(), proximo.getMonth(), 1), "00:00"),
  }
}

const previsto = (ativos: Agendamento[]) => `${formatarMoeda(ativos.reduce((soma, a) => soma + a.valor_total, 0))} previstos`

function ConcluirModal({ agendamento, onFechar }: { agendamento: Agendamento; onFechar: () => void }) {
  const [metodo, setMetodo] = useState<MetodoPagamento>("pix")
  const { mutate: concluir, isPending, error } = useConcluirAgendamento()

  return (
    <Modal titulo="Concluir Atendimento" onFechar={onFechar}>
      <div className="flex flex-col gap-5">
        <div className="border border-stone-900 bg-black rounded-xl p-4 flex flex-col gap-1 text-sm">
          <span className="text-stone-100">{agendamento.cliente_nome}</span>
          <span className="text-xs text-stone-500">
            {formatarDataHoraCurta(agendamento.data_hora)} • {agendamento.profissional_nome}
          </span>
          <span className="text-xs text-stone-400 mt-1">{agendamento.servicos.map((s) => s.nome).join(", ")}</span>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className={`${ui.label} mb-2`}>Forma de pagamento</legend>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(METODOS) as MetodoPagamento[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMetodo(m)}
                aria-pressed={metodo === m}
                className={`${ui.escolha(metodo === m)} px-4 py-3 text-sm`}
              >
                {METODOS[m]}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex items-baseline justify-between border-t border-stone-900 pt-4">
          <span className={ui.tag}>Total da comanda</span>
          <span className="font-serif text-3xl text-stone-100">{formatarMoeda(agendamento.valor_total)}</span>
        </div>

        {error && <p className={ui.erro}>{getApiErrorMessage(error, "Não foi possível concluir.")}</p>}

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onFechar} className={ui.btnSecundario}>
            Voltar
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() => concluir({ id: agendamento.id, metodo }, { onSuccess: onFechar })}
            className={ui.btnPrimario}
          >
            {isPending ? "Concluindo..." : "Concluir e gerar comanda"}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export function AgendaTab() {
  const { session } = useAuth()
  const souProfissional = session?.cargo === "profissional"

  const { dia, setDia, mes, setMes } = useDiaSelecionado()
  const [filtroProfissional, setFiltroProfissional] = useState("")
  const [concluindo, setConcluindo] = useState<Agendamento | null>(null)

  const profissionalId = souProfissional ? session.id : filtroProfissional
  const { data: profissionais = [] } = useProfissionais()
  const { data: agendamentos = [], isLoading, isError } = useAgendaGeral({ ...intervaloDoMes(mes), profissionalId })
  const cancelar = useCancelarAgendamento()

  const { porDia, diasMarcados } = useMemo(() => agruparPorDia(agendamentos), [agendamentos])

  function confirmarCancelamento(a: Agendamento) {
    if (window.confirm(`Cancelar o atendimento de ${a.cliente_nome}?`)) cancelar.mutate(a.id)
  }

  const filtro = !souProfissional && (
    <select
      value={filtroProfissional}
      onChange={(e) => setFiltroProfissional(e.target.value)}
      aria-label="Filtrar por profissional"
      className={ui.selectCompacto}
    >
      <option value="">Todas as profissionais</option>
      {profissionais.map((p) => (
        <option key={p.id} value={p.id}>
          {p.nome}
        </option>
      ))}
    </select>
  )

  return (
    <section className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
      <CalendarioMensal
        titulo={souProfissional ? "Minha Agenda" : "Agenda Geral do Salão"}
        mes={mes}
        onMudarMes={setMes}
        diaSelecionado={dia}
        onSelecionarDia={setDia}
        diasMarcados={diasMarcados}
        acoes={filtro}
      />

      <PainelDia
        dia={dia}
        agendamentos={porDia.get(dia) ?? []}
        mostrarCliente
        extra={previsto}
        estado={isLoading ? "Carregando agenda..." : isError ? "Não foi possível carregar a agenda." : undefined}
        erro={cancelar.error ? getApiErrorMessage(cancelar.error, "Não foi possível cancelar.") : undefined}
        acoes={(a) =>
          emAberto(a) && (
            <>
              <button onClick={() => setConcluindo(a)} className={ui.btnSecundario}>
                Concluir
              </button>
              <button
                onClick={() => confirmarCancelamento(a)}
                disabled={cancelar.isPending && cancelar.variables === a.id}
                className={ui.btnPerigo}
              >
                Cancelar
              </button>
            </>
          )
        }
      />

      {concluindo && <ConcluirModal agendamento={concluindo} onFechar={() => setConcluindo(null)} />}
    </section>
  )
}
