import { useState } from "react";
import type { Servico } from "../../../agendamentos";
import { ModalForm } from "../../../../components/ModalForm";
import { Campo } from "../../../../components/Campo";
import { ui } from "../../../../components/ui";
import { useSalvarServico } from "../../hooks/use-admin";

interface ServicoFormModalProps {
  servico: Servico | null; // null = novo
  onFechar: () => void;
}

// Montado só quando aberto (o estado inicial vem do serviço em edição)
export function ServicoFormModal({ servico, onFechar }: ServicoFormModalProps) {
  const [nome, setNome] = useState(servico?.nome ?? "");
  const [descricao, setDescricao] = useState(servico?.descricao ?? "");
  const [preco, setPreco] = useState(servico ? String(servico.preco) : "");
  const [duracao, setDuracao] = useState(servico ? String(servico.duracao_minutos) : "60");
  const { mutate: salvar, isPending, error } = useSalvarServico();

  function salvarForm() {
    salvar(
      {
        id: servico?.id,
        dados: {
          nome,
          descricao,
          preco: Number(preco.replace(",", ".")),
          duracao_minutos: Number(duracao),
        },
      },
      { onSuccess: onFechar }
    );
  }

  return (
    <ModalForm
      titulo={servico ? "Editar Serviço" : "Novo Serviço"}
      onFechar={onFechar}
      onSubmit={salvarForm}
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
  );
}
