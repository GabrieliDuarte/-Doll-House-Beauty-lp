import { useState } from "react"
import { FiCheck, FiClock, FiSearch } from "react-icons/fi"
import { Campo, EstadoVazio } from "../../components/Elementos"
import { ui } from "../../components/ui"
import { chaveHoje, formatarDuracao, formatarMoeda } from "../../lib/format"
import { useClientes, useDisponibilidade, useProfissionais, useServicos } from "./api"

interface SelecaoProps {
  selecionada: string | null
  onSelecionar: (id: string) => void
}

const iniciais = (nome: string) =>
  nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("")

export function SelecaoProfissional({ selecionada, onSelecionar }: SelecaoProps) {
  const { data: profissionais, isLoading, isError } = useProfissionais()

  if (isLoading) return <EstadoVazio compacto>Carregando especialistas...</EstadoVazio>
  if (isError) return <EstadoVazio compacto>Não foi possível carregar as especialistas.</EstadoVazio>
  if (!profissionais?.length) {
    return <EstadoVazio compacto>Ainda não há especialistas disponíveis para agendamento. Volte em breve!</EstadoVazio>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {profissionais.map((p) => {
        const ativa = p.id === selecionada
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onSelecionar(p.id)}
            aria-pressed={ativa}
            className={`${ui.opcao(ativa)} flex items-center gap-4 p-4`}
          >
            <span
              className={`w-11 h-11 rounded-full border flex items-center justify-center font-serif text-sm ${
                ativa ? "bg-stone-100 text-black border-stone-100" : "border-stone-700 text-stone-300"
              }`}
            >
              {iniciais(p.nome)}
            </span>
            <div>
              <span className="block text-sm text-stone-100">{p.nome}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500">Especialista</span>
            </div>
          </button>
        )
      })}
    </div>
  )
}

export function SelecaoCliente({ selecionada, onSelecionar }: SelecaoProps) {
  const { data: clientes, isLoading, isError } = useClientes()
  const [busca, setBusca] = useState("")

  if (isLoading) return <EstadoVazio compacto>Carregando clientes...</EstadoVazio>
  if (isError) return <EstadoVazio compacto>Não foi possível carregar as clientes.</EstadoVazio>
  if (!clientes?.length) {
    return <EstadoVazio compacto>Nenhuma cliente cadastrada. Peça para a cliente criar a conta em /register.</EstadoVazio>
  }

  const termo = busca.trim().toLowerCase()
  const filtradas = clientes.filter(
    (c) =>
      !termo || c.nome.toLowerCase().includes(termo) || c.email?.toLowerCase().includes(termo) || c.telefone.includes(termo)
  )

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome, e-mail ou telefone"
          aria-label="Buscar cliente"
          className={`${ui.input} pl-11`}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-72 overflow-y-auto pr-1">
        {filtradas.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelecionar(c.id)}
            aria-pressed={c.id === selecionada}
            className={`${ui.opcao(c.id === selecionada)} p-4`}
          >
            <span className="block text-sm text-stone-100">{c.nome}</span>
            <span className="block text-xs text-stone-500 truncate">{c.email || c.telefone}</span>
          </button>
        ))}
        {filtradas.length === 0 && <p className="text-sm text-stone-500">Nenhuma cliente encontrada.</p>}
      </div>
    </div>
  )
}

export function SelecaoServicos({ selecionados, onAlternar }: { selecionados: string[]; onAlternar: (id: string) => void }) {
  const { data, isLoading, isError } = useServicos()
  const servicos = data?.filter((s) => s.ativo)

  if (isLoading) return <EstadoVazio compacto>Carregando procedimentos...</EstadoVazio>
  if (isError) return <EstadoVazio compacto>Não foi possível carregar os procedimentos.</EstadoVazio>
  if (!servicos?.length) return <EstadoVazio compacto>Nenhum procedimento disponível no momento.</EstadoVazio>

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {servicos.map((s) => {
        const ativo = selecionados.includes(s.id)
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onAlternar(s.id)}
            aria-pressed={ativo}
            className={`${ui.opcao(ativo)} flex gap-4 p-5`}
          >
            <span
              className={`mt-1 w-5 h-5 shrink-0 rounded border flex items-center justify-center text-xs ${
                ativo ? "bg-stone-100 border-stone-100 text-black" : "border-stone-700"
              }`}
            >
              {ativo && <FiCheck />}
            </span>
            <div className="flex flex-col gap-2 flex-1">
              <span className="font-serif text-lg text-stone-100 leading-tight">{s.nome}</span>
              {s.descricao && <span className="text-xs text-stone-400 font-light leading-relaxed">{s.descricao}</span>}
              <div className="flex items-center justify-between mt-1">
                <span className="flex items-center gap-1.5 text-xs text-stone-500">
                  <FiClock /> {formatarDuracao(s.duracao_minutos)}
                </span>
                <span className="text-sm text-stone-100">{formatarMoeda(s.preco)}</span>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}

interface SelecaoHorarioProps {
  profissionalId: string | null
  duracao: number
  data: string
  onMudarData: (data: string) => void
  hora: string | null
  onSelecionarHora: (hora: string) => void
}

export function SelecaoHorario({ profissionalId, duracao, data, onMudarData, hora, onSelecionarHora }: SelecaoHorarioProps) {
  const { data: horarios, isLoading, isError } = useDisponibilidade(profissionalId, data, duracao)
  const faixa = horarios?.length ? `de ${horarios[0].hora} às ${horarios[horarios.length - 1].hora}` : "do salão"

  function renderHorarios() {
    if (!profissionalId) return <EstadoVazio compacto>Escolha uma especialista para ver os horários.</EstadoVazio>
    if (duracao === 0) return <EstadoVazio compacto>Escolha ao menos um procedimento para ver os horários.</EstadoVazio>
    if (!data) return <EstadoVazio compacto>Escolha uma data.</EstadoVazio>
    if (isLoading) return <EstadoVazio compacto>Buscando horários livres...</EstadoVazio>
    if (isError) return <EstadoVazio compacto>Não foi possível carregar os horários.</EstadoVazio>
    if (!horarios?.some((h) => h.disponivel)) {
      return <EstadoVazio compacto>Sem horários livres nesta data. Tente outro dia ou outra especialista.</EstadoVazio>
    }

    return (
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
        {horarios.map((h) => {
          const ativo = h.hora === hora
          return (
            <button
              key={h.hora}
              type="button"
              disabled={!h.disponivel}
              onClick={() => onSelecionarHora(h.hora)}
              aria-pressed={ativo}
              title={h.disponivel ? undefined : "Horário indisponível"}
              className={`rounded-lg border py-2.5 text-sm transition-colors ${
                ativo
                  ? "bg-stone-100 border-stone-100 text-black cursor-pointer"
                  : h.disponivel
                    ? "bg-black border-stone-800 text-stone-200 hover:border-stone-500 cursor-pointer"
                    : "bg-stone-950 border-stone-900 text-stone-700 line-through cursor-not-allowed"
              }`}
            >
              {h.hora}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
      <div className="flex flex-col gap-2">
        <Campo id="data" label="Data">
          <input
            id="data"
            type="date"
            min={chaveHoje()}
            value={data}
            onChange={(e) => onMudarData(e.target.value)}
            className={ui.input}
          />
        </Campo>
        <p className="text-xs text-stone-500 font-light mt-1">Horários {faixa}. Riscados já estão ocupados.</p>
      </div>

      <div>
        <span className={`block ${ui.label} mb-2`}>Horários</span>
        {renderHorarios()}
      </div>
    </div>
  )
}
