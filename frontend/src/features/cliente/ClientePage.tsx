import { useMemo } from "react"
import { BannerBoasVindas, CabecalhoApp, UsuarioLogado } from "../../components/CabecalhoApp"
import { CardMetrica } from "../../components/Elementos"
import { ui } from "../../components/ui"
import { getApiErrorMessage } from "../../lib/api"
import { formatarDataHoraCurta, primeiroNome } from "../../lib/format"
import { useCancelarAgendamento, useMeusAgendamentos } from "../agendamentos/api"
import { CalendarioMensal } from "../agendamentos/Calendario"
import { PainelDia } from "../agendamentos/PainelDia"
import { agruparPorDia, emAberto, proximosAgendamentos, useDiaSelecionado } from "../agendamentos/utils"
import type { Agendamento } from "../agendamentos/tipos"
import { useAuth } from "../auth/sessao"

const podeCancelar = (a: Agendamento) => emAberto(a) && new Date(a.data_hora).getTime() > Date.now()

export function ClientePage() {
  const { session } = useAuth()
  const { dia, setDia, mes, setMes } = useDiaSelecionado()
  const { data: agendamentos = [], isLoading, isError } = useMeusAgendamentos()
  const cancelar = useCancelarAgendamento()

  const { porDia, diasMarcados } = useMemo(() => agruparPorDia(agendamentos), [agendamentos])
  const futuros = useMemo(() => proximosAgendamentos(agendamentos), [agendamentos])
  const proximo = futuros[0]
  const agendados = isLoading ? 0 : futuros.length

  function confirmarCancelamento(a: Agendamento) {
    if (window.confirm("Deseja mesmo cancelar este atendimento?")) cancelar.mutate(a.id)
  }

  return (
    <div className="min-h-screen bg-black text-stone-100">
      <CabecalhoApp largura="6xl">
        <UsuarioLogado detalhe={session?.email} />
      </CabecalhoApp>

      <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-6">
        <BannerBoasVindas
          tag="Área do Cliente"
          titulo={`Olá, ${primeiroNome(session?.nome, "Cliente")}!`}
          descricao="Acompanhe seus atendimentos ou marque um novo horário com nossas especialistas."
        />

        {isError && (
          <p className="text-sm text-amber-200/90">Não foi possível carregar seus agendamentos. Tente recarregar a página.</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <CardMetrica
            rotulo="Próximo Atendimento"
            valor={proximo ? formatarDataHoraCurta(proximo.data_hora) : "Nenhum marcado"}
            detalhe={proximo && `${proximo.servicos.map((s) => s.nome).join(", ")} • ${proximo.profissional_nome}`}
          />
          <CardMetrica
            rotulo="Atendimentos Agendados"
            valor={String(agendados)}
            detalhe={agendados === 1 ? "horário futuro" : "horários futuros"}
          />
          <CardMetrica
            rotulo="Total no Histórico"
            valor={String(isLoading ? 0 : agendamentos.length)}
            detalhe="agendamentos no total"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
          <CalendarioMensal
            titulo="Meus Atendimentos Agendados"
            mes={mes}
            onMudarMes={setMes}
            diaSelecionado={dia}
            onSelecionarDia={setDia}
            diasMarcados={diasMarcados}
          />
          <PainelDia
            dia={dia}
            agendamentos={porDia.get(dia) ?? []}
            erro={cancelar.error ? getApiErrorMessage(cancelar.error, "Não foi possível cancelar.") : undefined}
            acoes={(a) => {
              const cancelando = cancelar.isPending && cancelar.variables === a.id
              return (
                podeCancelar(a) && (
                  <button onClick={() => confirmarCancelamento(a)} disabled={cancelando} className={ui.btnPerigo}>
                    {cancelando ? "Cancelando..." : "Cancelar"}
                  </button>
                )
              )
            }}
          />
        </div>
      </main>
    </div>
  )
}
