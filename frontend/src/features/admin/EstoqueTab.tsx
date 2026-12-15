import { useState } from "react"
import { FiAlertTriangle } from "react-icons/fi"
import { CabecalhoSecao, Campo, ListaComEstado, SeloAtivo } from "../../components/Elementos"
import { ModalForm } from "../../components/Modal"
import { ui } from "../../components/ui"
import { getApiErrorMessage } from "../../lib/api"
import { formatarMoeda } from "../../lib/format"
import { useEstoque, useExcluirProduto, useSalvarProduto } from "./api"
import type { CategoriaEstoque, ProdutoEstoque } from "./tipos"

const CATEGORIAS: Record<CategoriaEstoque, string> = { revenda: "Revenda", interno: "Consumo interno" }

function ProdutoForm({ produto, onFechar }: { produto: ProdutoEstoque | null; onFechar: () => void }) {
  const [nome, setNome] = useState(produto?.nome ?? "")
  const [categoria, setCategoria] = useState<CategoriaEstoque>(produto?.categoria ?? "revenda")
  const [preco, setPreco] = useState(produto ? String(produto.preco_unitario) : "")
  const [quantidade, setQuantidade] = useState(produto ? String(produto.quantidade) : "0")
  const [minima, setMinima] = useState(produto ? String(produto.quantidade_minima) : "1")
  const { mutate: salvar, isPending, error } = useSalvarProduto()

  function enviar() {
    const dados = {
      nome,
      categoria,
      preco_unitario: Number(preco.replace(",", ".")),
      quantidade: Number(quantidade),
      quantidade_minima: Number(minima),
    }
    salvar({ id: produto?.id, dados }, { onSuccess: onFechar })
  }

  return (
    <ModalForm
      titulo={produto ? "Editar Produto" : "Novo Produto"}
      onFechar={onFechar}
      onSubmit={enviar}
      isPending={isPending}
      error={error}
      mensagemErro="Não foi possível salvar o produto."
    >
      <Campo id="produto-nome" label="Nome">
        <input id="produto-nome" required value={nome} onChange={(e) => setNome(e.target.value)} className={ui.input} />
      </Campo>
      <div className="grid grid-cols-2 gap-4">
        <Campo id="produto-categoria" label="Categoria">
          <select
            id="produto-categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value as CategoriaEstoque)}
            className={ui.input}
          >
            {Object.entries(CATEGORIAS).map(([valor, texto]) => (
              <option key={valor} value={valor}>
                {texto}
              </option>
            ))}
          </select>
        </Campo>
        <Campo id="produto-preco" label="Preço unitário (R$)">
          <input
            id="produto-preco"
            required
            inputMode="decimal"
            placeholder="79,90"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            className={ui.input}
          />
        </Campo>
        <Campo id="produto-quantidade" label="Quantidade">
          <input
            id="produto-quantidade"
            required
            type="number"
            min={0}
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            className={ui.input}
          />
        </Campo>
        <Campo id="produto-minima" label="Alerta abaixo de">
          <input
            id="produto-minima"
            required
            type="number"
            min={0}
            value={minima}
            onChange={(e) => setMinima(e.target.value)}
            className={ui.input}
          />
        </Campo>
      </div>
    </ModalForm>
  )
}

export function EstoqueTab() {
  const { data: produtos, isLoading, isError } = useEstoque()
  const alternar = useSalvarProduto()
  const excluir = useExcluirProduto()
  const [editando, setEditando] = useState<ProdutoEstoque | null | undefined>(undefined)
  const erroAcao = alternar.error || excluir.error

  function alternarAtivo(p: ProdutoEstoque) {
    excluir.reset()
    alternar.mutate({ id: p.id, dados: { ativo: !p.ativo } })
  }

  function confirmarExclusao(p: ProdutoEstoque) {
    if (!window.confirm(`Excluir o produto "${p.nome}"? Esta ação não pode ser desfeita.`)) return
    alternar.reset()
    excluir.mutate(p.id)
  }

  return (
    <section>
      <CabecalhoSecao
        titulo="Estoque / Produtos"
        descricao="Produtos de consumo interno (lavatório) e de revenda."
        acao={
          <button onClick={() => setEditando(null)} className={ui.btnPrimario}>
            + Novo Produto
          </button>
        }
      />

      {erroAcao && <p className={`${ui.erro} mb-4`}>{getApiErrorMessage(erroAcao, "Não foi possível concluir a ação.")}</p>}

      <ListaComEstado
        itens={produtos}
        carregando={isLoading}
        falhou={isError}
        nome="o estoque"
        vazio="Nenhum produto cadastrado ainda."
      >
        {(lista) => (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {lista.map((p) => {
              const baixo = p.ativo && p.quantidade <= p.quantidade_minima
              return (
                <article key={p.id} className={`${ui.card} p-6 flex flex-col gap-3 ${p.ativo ? "" : "opacity-60"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-xl text-stone-100">{p.nome}</h3>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500">{CATEGORIAS[p.categoria]}</span>
                    </div>
                    <SeloAtivo ativo={p.ativo} />
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-stone-500">Em estoque</span>
                      <span className={`font-serif text-2xl ${baixo ? "text-amber-200" : "text-stone-100"}`}>
                        {p.quantidade} un.
                      </span>
                    </div>
                    <span className="font-serif text-lg text-stone-100">{formatarMoeda(p.preco_unitario)}</span>
                  </div>
                  {baixo && (
                    <p className="flex items-center gap-2 text-xs text-amber-200/90">
                      <FiAlertTriangle /> Estoque baixo (mínimo {p.quantidade_minima})
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2 border-t border-stone-900 pt-4">
                    <button onClick={() => setEditando(p)} className={ui.btnSecundario}>
                      Editar
                    </button>
                    <button onClick={() => alternarAtivo(p)} disabled={alternar.isPending} className={ui.btnSecundario}>
                      {p.ativo ? "Inativar" : "Ativar"}
                    </button>
                    <button onClick={() => confirmarExclusao(p)} disabled={excluir.isPending} className={ui.btnPerigo}>
                      Excluir
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </ListaComEstado>

      {editando !== undefined && <ProdutoForm produto={editando} onFechar={() => setEditando(undefined)} />}
    </section>
  )
}
