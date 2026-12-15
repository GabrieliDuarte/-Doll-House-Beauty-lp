import { useState, type ReactNode } from "react"
import { Link, useNavigate } from "react-router-dom"
import { FiArrowLeft } from "react-icons/fi"
import { CabecalhoApp } from "../../components/CabecalhoApp"
import { ui } from "../../components/ui"
import { getApiErrorMessage } from "../../lib/api"
import { chaveHoje, formatarDataHoraCurta, formatarDuracao, formatarMoeda, montarDataHora, qtd } from "../../lib/format"
import { getHomePath, useAuth } from "../auth/sessao"
import { useCriarAgendamento, useProfissionais, useServicos } from "./api"
import { SelecaoCliente, SelecaoHorario, SelecaoProfissional, SelecaoServicos } from "./Selecoes"

interface EtapaProps {
  numero: number
  titulo: string
  descricao?: string
  concluida: boolean
  children: ReactNode
}

function Etapa({ numero, titulo, descricao, concluida, children }: EtapaProps) {
  return (
    <section className={`${ui.card} p-6 md:p-8`}>
      <header className="flex items-start gap-4 mb-6">
        <span
          className={`w-9 h-9 shrink-0 rounded-full border flex items-center justify-center font-serif text-sm transition-colors ${
            concluida ? "bg-stone-100 border-stone-100 text-black" : "border-stone-700 text-stone-300"
          }`}
        >
          {numero}
        </span>
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-500">Etapa {numero}</span>
          <h2 className="font-serif text-2xl text-stone-100">{titulo}</h2>
          {descricao && <p className="text-sm text-stone-400 font-light mt-1">{descricao}</p>}
        </div>
      </header>
      {children}
    </section>
  )
}

export function AgendarPage() {
  const navigate = useNavigate()
  const { session } = useAuth()
  const ehEquipe = session?.cargo !== "cliente"
  const voltarPara = ehEquipe ? "/dashboard?aba=agenda" : getHomePath(session?.cargo)

  const [clienteId, setClienteId] = useState<string | null>(null)
  const [profissionalId, setProfissionalId] = useState<string | null>(null)
  const [servicoIds, setServicoIds] = useState<string[]>([])
  const [data, setData] = useState(chaveHoje())
  const [hora, setHora] = useState<string | null>(null)

  const { data: servicos = [] } = useServicos()
  const { data: profissionais = [] } = useProfissionais()
  const { mutate: criar, isPending, error, reset } = useCriarAgendamento()

  const escolhidos = servicos.filter((s) => s.ativo && servicoIds.includes(s.id))
  const total = escolhidos.reduce((soma, s) => soma + s.preco, 0)
  const duracao = escolhidos.reduce((soma, s) => soma + s.duracao_minutos, 0)
  const profissional = profissionais.find((p) => p.id === profissionalId)
  const podeConfirmar = (!ehEquipe || !!clienteId) && !!profissionalId && escolhidos.length > 0 && !!data && !!hora
  const passo = ehEquipe ? 1 : 0

  function escolherHora(novaHora: string | null) {
    setHora(novaHora)
    reset()
  }

  function alternarServico(id: string) {
    setServicoIds((atual) => (atual.includes(id) ? atual.filter((s) => s !== id) : [...atual, id]))
    escolherHora(null)
  }

  function confirmar() {
    if (!podeConfirmar) return
    criar(
      {
        cliente_id: ehEquipe ? clienteId! : undefined,
        profissional_id: profissionalId!,
        servico_ids: escolhidos.map((s) => s.id),
        data_hora: montarDataHora(data, hora!),
      },
      {
        onSuccess: () => navigate(voltarPara, { replace: true, state: { dataSelecionada: data } }),
        onError: () => setHora(null),
      }
    )
  }

  const detalhe = [profissional?.nome, hora && formatarDataHoraCurta(montarDataHora(data, hora))].filter(Boolean).join(" • ")

  return (
    <div className="min-h-screen bg-black text-stone-100 flex flex-col">
      <CabecalhoApp largura="5xl">
        <Link to={voltarPara} className={`${ui.btnSecundario} flex items-center gap-2 text-xs px-4`}>
          <FiArrowLeft /> Voltar ao painel
        </Link>
      </CabecalhoApp>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 flex flex-col gap-6">
        <div className="mb-2">
          <h1 className="font-serif text-4xl tracking-tight text-stone-100">Novo Agendamento</h1>
          <p className="text-sm text-stone-400 font-light mt-2">
            Escolha a especialista, os procedimentos, a data e o melhor horário.
          </p>
        </div>

        {ehEquipe && (
          <Etapa numero={1} titulo="Escolha a Cliente" concluida={!!clienteId}>
            <SelecaoCliente selecionada={clienteId} onSelecionar={setClienteId} />
          </Etapa>
        )}

        <Etapa numero={1 + passo} titulo="Escolha a Especialista" concluida={!!profissionalId}>
          <SelecaoProfissional
            selecionada={profissionalId}
            onSelecionar={(id) => {
              setProfissionalId(id)
              escolherHora(null)
            }}
          />
        </Etapa>

        <Etapa
          numero={2 + passo}
          titulo="Escolha os Procedimentos"
          descricao="Você pode combinar mais de um procedimento no mesmo atendimento."
          concluida={escolhidos.length > 0}
        >
          <SelecaoServicos selecionados={servicoIds} onAlternar={alternarServico} />
        </Etapa>

        <Etapa numero={3 + passo} titulo="Escolha a Data e o Horário" concluida={!!hora}>
          <SelecaoHorario
            profissionalId={profissionalId}
            duracao={duracao}
            data={data}
            onMudarData={(novaData) => {
              setData(novaData)
              escolherHora(null)
            }}
            hora={hora}
            onSelecionarHora={escolherHora}
          />
        </Etapa>
      </main>

      <div className="sticky bottom-0 z-10 border-t border-stone-800 bg-stone-950/95 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-stone-500">Resumo do Agendamento</span>
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl text-stone-100">{formatarMoeda(total)}</span>
              {escolhidos.length > 0 && (
                <span className="text-xs text-stone-400">
                  {qtd(escolhidos.length, "procedimento", "procedimentos")} • {formatarDuracao(duracao)}
                </span>
              )}
            </div>
            {detalhe && <p className="text-xs text-stone-400 mt-0.5">{detalhe}</p>}
            {error && (
              <p className={`${ui.erro} mt-1`}>{getApiErrorMessage(error, "Não foi possível confirmar o agendamento.")}</p>
            )}
          </div>

          <button
            type="button"
            onClick={confirmar}
            disabled={!podeConfirmar || isPending}
            className={`${ui.btnPrimario} px-8 py-4`}
          >
            {isPending ? "Confirmando..." : "Confirmar Agendamento"}
          </button>
        </div>
      </div>
    </div>
  )
}
