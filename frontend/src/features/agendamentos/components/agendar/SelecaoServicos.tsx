import { FiCheck, FiClock } from "react-icons/fi";
import { formatarDuracao, formatarMoeda } from "../../../../lib/format";
import { useServicosAtivos } from "../../hooks/use-catalogo";
import { EstadoVazio } from "../../../../components/EstadoVazio";
import { ui } from "../../../../components/ui";

interface SelecaoServicosProps {
  selecionados: string[];
  onAlternar: (id: string) => void;
}

export function SelecaoServicos({ selecionados, onAlternar }: SelecaoServicosProps) {
  const { data: servicos, isLoading, isError } = useServicosAtivos();

  if (isLoading) return <EstadoVazio compacto>Carregando procedimentos...</EstadoVazio>;
  if (isError) return <EstadoVazio compacto>Não foi possível carregar os procedimentos.</EstadoVazio>;
  if (!servicos?.length) return <EstadoVazio compacto>Nenhum procedimento disponível no momento.</EstadoVazio>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {servicos.map((s) => {
        const ativo = selecionados.includes(s.id);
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
        );
      })}
    </div>
  );
}
