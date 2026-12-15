import { useState } from "react";
import { FiAlertTriangle } from "react-icons/fi";
import { ui } from "../../../../components/ui";
import { getApiErrorMessage } from "../../../../lib/api";
import { formatarMoeda } from "../../../../lib/format";
import { useEstoque, useExcluirProduto, useSalvarProduto } from "../../hooks/use-admin";
import type { ProdutoEstoque } from "../../types/admin.types";
import { AtivoBadge } from "../AtivoBadge";
import { CabecalhoAba } from "../CabecalhoAba";
import { EstadoVazio } from "../../../../components/EstadoVazio";
import { ProdutoFormModal } from "./ProdutoFormModal";

const CATEGORIA_LABEL = { interno: "Consumo interno", revenda: "Revenda" } as const;

export function EstoqueTab() {
  const { data: produtos, isLoading, isError } = useEstoque();
  const alternar = useSalvarProduto();
  const excluir = useExcluirProduto();
  const [editando, setEditando] = useState<ProdutoEstoque | null | undefined>(undefined);
  const erroAcao = alternar.error || excluir.error;

  function confirmarExclusao(p: ProdutoEstoque) {
    if (window.confirm(`Excluir o produto "${p.nome}"? Esta ação não pode ser desfeita.`)) {
      alternar.reset();
      excluir.mutate(p.id);
    }
  }

  return (
    <section>
      <CabecalhoAba
        titulo="Estoque / Produtos"
        descricao="Produtos de consumo interno (lavatório) e de revenda."
        acao={
          <button onClick={() => setEditando(null)} className={ui.btnPrimario}>
            + Novo Produto
          </button>
        }
      />

      {erroAcao && <p className={`${ui.erro} mb-4`}>{getApiErrorMessage(erroAcao, "Não foi possível concluir a ação.")}</p>}

      {isLoading ? (
        <EstadoVazio>Carregando estoque...</EstadoVazio>
      ) : isError ? (
        <EstadoVazio>Não foi possível carregar o estoque.</EstadoVazio>
      ) : !produtos?.length ? (
        <EstadoVazio>Nenhum produto cadastrado ainda.</EstadoVazio>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {produtos.map((p) => {
            const baixo = p.ativo && p.quantidade <= p.quantidade_minima;
            return (
              <article key={p.id} className={`${ui.card} p-6 flex flex-col gap-3 ${p.ativo ? "" : "opacity-60"}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-stone-100">{p.nome}</h3>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
                      {CATEGORIA_LABEL[p.categoria]}
                    </span>
                  </div>
                  <AtivoBadge ativo={p.ativo} />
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
                  <button
                    onClick={() => {
                      excluir.reset();
                      alternar.mutate({ id: p.id, dados: { ativo: !p.ativo } });
                    }}
                    disabled={alternar.isPending}
                    className={ui.btnSecundario}
                  >
                    {p.ativo ? "Inativar" : "Ativar"}
                  </button>
                  <button onClick={() => confirmarExclusao(p)} disabled={excluir.isPending} className={ui.btnPerigo}>
                    Excluir
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {editando !== undefined && <ProdutoFormModal produto={editando} onFechar={() => setEditando(undefined)} />}
    </section>
  );
}
