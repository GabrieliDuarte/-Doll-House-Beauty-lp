import { useState } from "react"
import { FiClock } from "react-icons/fi"
import { CabecalhoSecao, Campo, ListaComEstado, SeloAtivo } from "../../components/Elementos"
import { ModalForm } from "../../components/Modal"
import { ui } from "../../components/ui"
import { getApiErrorMessage } from "../../lib/api"
import { formatarDuracao, formatarMoeda } from "../../lib/format"
import { useServicos } from "../agendamentos/api"
import type { Servico } from "../agendamentos/tipos"
import { useExcluirServico, useSalvarServico } from "./api"

function ServicoForm({ servico, onFechar }: { servico: Servico | null; onFechar: () => void }) {
  const [nome, setNome] = useState(servico?.nome ?? "")
  const [descricao, setDescricao] = useState(servico?.descricao ?? "")
  const [preco, setPreco] = useState(servico ? String(servico.preco) : "")
  const [duracao, setDuracao] = useState(servico ? String(servico.duracao_minutos) : "60")
  const { mutate: salvar, isPending, error } = useSalvarServico()

  function enviar() {
    const dados = { nome, descricao, preco: Number(preco.replace(",", ".")), duracao_minutos: Number(duracao) }
    salvar({ id: servico?.id, dados }, { onSuccess: onFechar })
  }

  return (
    <ModalForm
      titulo={servico ? "Editar Serviço" : "Novo Serviço"}
      onFechar={onFechar}
      onSubmit={enviar}
      isPending={isPending}
      error={error}
      mensagemErro="Não foi possível salvar o serviço."
    >
      <Campo id="servico-nome" label="Nome">
        <input id="servico-nome" required value={nome} onChange={(e) => setNome(e.target.value)} className={ui.input} />
      </Campo>
      <Campo id="servico-descricao" label="Descrição">
        <textarea
          id="servico-descricao"
          rows={3}
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          className={ui.input}
        />
      </Campo>
      <div className="grid grid-cols-2 gap-4">
        <Campo id="servico-preco" label="Preço (R$)">
          <input
            id="servico-preco"
            required
            inputMode="decimal"
            placeholder="150,00"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            className={ui.input}
          />
        </Campo>
        <Campo id="servico-duracao" label="Duração (min)">
          <input
            id="servico-duracao"
            required
            type="number"
            min={5}
            max={600}
            step={5}
            value={duracao}
            onChange={(e) => setDuracao(e.target.value)}
            className={ui.input}
          />
        </Campo>
      </div>
    </ModalForm>
  )
}

export function ServicosTab() {
  const { data: servicos, isLoading, isError } = useServicos()
  const alternar = useSalvarServico()
  const excluir = useExcluirServico()
  const [editando, setEditando] = useState<Servico | null | undefined>(undefined)
  const erroAcao = alternar.error || excluir.error

  function alternarAtivo(s: Servico) {
    excluir.reset()
    alternar.mutate({ id: s.id, dados: { ativo: !s.ativo } })
  }

  function confirmarExclusao(s: Servico) {
    if (!window.confirm(`Excluir o serviço "${s.nome}"? Esta ação não pode ser desfeita.`)) return
    alternar.reset()
    excluir.mutate(s.id)
  }

  return (
    <section>
      <CabecalhoSecao
        titulo="Serviços"
        descricao="Catálogo de procedimentos exibido para as clientes no agendamento."
        acao={
          <button onClick={() => setEditando(null)} className={ui.btnPrimario}>
            + Novo Serviço
          </button>
        }
      />

      {erroAcao && <p className={`${ui.erro} mb-4`}>{getApiErrorMessage(erroAcao, "Não foi possível concluir a ação.")}</p>}

      <ListaComEstado
        itens={servicos}
        carregando={isLoading}
        falhou={isError}
        nome="os serviços"
        vazio="Nenhum serviço cadastrado ainda."
      >
        {(lista) => (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lista.map((s) => (
              <article key={s.id} className={`${ui.card} p-6 flex flex-col gap-3 ${s.ativo ? "" : "opacity-60"}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl text-stone-100">{s.nome}</h3>
                  <SeloAtivo ativo={s.ativo} />
                </div>
                {s.descricao && <p className="text-sm text-stone-400 font-light leading-relaxed">{s.descricao}</p>}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-stone-500">
                    <FiClock /> {formatarDuracao(s.duracao_minutos)}
                  </span>
                  <span className="font-serif text-lg text-stone-100">{formatarMoeda(s.preco)}</span>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-stone-900 pt-4">
                  <button onClick={() => setEditando(s)} className={ui.btnSecundario}>
                    Editar
                  </button>
                  <button onClick={() => alternarAtivo(s)} disabled={alternar.isPending} className={ui.btnSecundario}>
                    {s.ativo ? "Inativar" : "Ativar"}
                  </button>
                  <button onClick={() => confirmarExclusao(s)} disabled={excluir.isPending} className={ui.btnPerigo}>
                    Excluir
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </ListaComEstado>

      {editando !== undefined && <ServicoForm servico={editando} onFechar={() => setEditando(undefined)} />}
    </section>
  )
}
