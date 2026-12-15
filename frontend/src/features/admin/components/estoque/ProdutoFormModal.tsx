import { useState } from "react";
import { ModalForm } from "../../../../components/ModalForm";
import { Campo } from "../../../../components/Campo";
import { ui } from "../../../../components/ui";
import { useSalvarProduto } from "../../hooks/use-admin";
import type { CategoriaEstoque, ProdutoEstoque } from "../../types/admin.types";

interface ProdutoFormModalProps {
  produto: ProdutoEstoque | null; // null = novo
  onFechar: () => void;
}

export function ProdutoFormModal({ produto, onFechar }: ProdutoFormModalProps) {
  const [nome, setNome] = useState(produto?.nome ?? "");
  const [categoria, setCategoria] = useState<CategoriaEstoque>(produto?.categoria ?? "revenda");
  const [preco, setPreco] = useState(produto ? String(produto.preco_unitario) : "");
  const [quantidade, setQuantidade] = useState(produto ? String(produto.quantidade) : "0");
  const [minima, setMinima] = useState(produto ? String(produto.quantidade_minima) : "1");
  const { mutate: salvar, isPending, error } = useSalvarProduto();

  function salvarForm() {
    salvar(
      {
        id: produto?.id,
        dados: {
          nome,
          categoria,
          preco_unitario: Number(preco.replace(",", ".")),
          quantidade: Number(quantidade),
          quantidade_minima: Number(minima),
        },
      },
      { onSuccess: onFechar }
    );
  }

  return (
    <ModalForm
      titulo={produto ? "Editar Produto" : "Novo Produto"}
      onFechar={onFechar}
      onSubmit={salvarForm}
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
            <option value="revenda">Revenda</option>
            <option value="interno">Consumo interno</option>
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
  );
}
