import { formatarDuracao, formatarMoeda, qtd } from "../../../../lib/format";
import { ui } from "../../../../components/ui";

interface ResumoAgendamentoBarProps {
  total: number;
  duracao: number;
  quantidade: number;
  detalhe?: string; // ex.: "Camila Rocha • 16/12 às 10:00"
  podeConfirmar: boolean;
  confirmando: boolean;
  erro?: string;
  onConfirmar: () => void;
}

export function ResumoAgendamentoBar({
  total,
  duracao,
  quantidade,
  detalhe,
  podeConfirmar,
  confirmando,
  erro,
  onConfirmar,
}: ResumoAgendamentoBarProps) {
  return (
    <div className="sticky bottom-0 z-10 border-t border-stone-800 bg-stone-950/95 backdrop-blur">
      <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-500">Resumo do Agendamento</span>
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-3xl text-stone-100">{formatarMoeda(total)}</span>
            {quantidade > 0 && (
              <span className="text-xs text-stone-400">
                {qtd(quantidade, "procedimento", "procedimentos")} • {formatarDuracao(duracao)}
              </span>
            )}
          </div>
          {detalhe && <p className="text-xs text-stone-400 mt-0.5">{detalhe}</p>}
          {erro && <p className={`${ui.erro} mt-1`}>{erro}</p>}
        </div>

        <button
          type="button"
          onClick={onConfirmar}
          disabled={!podeConfirmar || confirmando}
          className={`${ui.btnPrimario} px-8 py-4`}
        >
          {confirmando ? "Confirmando..." : "Confirmar Agendamento"}
        </button>
      </div>
    </div>
  );
}
