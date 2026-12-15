import { useState } from "react";
import type { Agendamento } from "../../../agendamentos";
import { Modal } from "../../../../components/Modal";
import { ui } from "../../../../components/ui";
import { getApiErrorMessage } from "../../../../lib/api";
import { formatarDataHoraCurta, formatarMoeda } from "../../../../lib/format";
import { useConcluirAgendamento } from "../../hooks/use-admin";
import type { MetodoPagamento } from "../../types/admin.types";

const METODOS: { valor: MetodoPagamento; label: string }[] = [
  { valor: "pix", label: "PIX" },
  { valor: "cartao_credito", label: "Cartão de crédito" },
  { valor: "cartao_debito", label: "Cartão de débito" },
  { valor: "dinheiro", label: "Dinheiro" },
];

// Conclui o atendimento e gera a comanda paga (faturamento + comissão)
export function ConcluirModal({ agendamento, onFechar }: { agendamento: Agendamento; onFechar: () => void }) {
  const [metodo, setMetodo] = useState<MetodoPagamento>("pix");
  const { mutate: concluir, isPending, error } = useConcluirAgendamento();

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
            {METODOS.map((m) => (
              <button
                key={m.valor}
                type="button"
                onClick={() => setMetodo(m.valor)}
                aria-pressed={metodo === m.valor}
                className={`rounded-lg border px-4 py-3 text-sm transition-colors cursor-pointer ${
                  metodo === m.valor
                    ? "bg-stone-100 border-stone-100 text-black"
                    : "bg-black border-stone-800 text-stone-300 hover:border-stone-600"
                }`}
              >
                {m.label}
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
  );
}
