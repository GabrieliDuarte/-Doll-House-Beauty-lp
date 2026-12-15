import { chaveHoje } from "../../../../lib/format";
import { useDisponibilidade } from "../../hooks/use-agendamentos";
import { Campo } from "../../../../components/Campo";
import { EstadoVazio } from "../../../../components/EstadoVazio";
import { ui } from "../../../../components/ui";

interface SelecaoHorarioProps {
  profissionalId: string | null;
  duracao: number;
  data: string;
  onMudarData: (data: string) => void;
  hora: string | null;
  onSelecionarHora: (hora: string) => void;
}

export function SelecaoHorario({ profissionalId, duracao, data, onMudarData, hora, onSelecionarHora }: SelecaoHorarioProps) {
  const { data: horarios, isLoading, isError } = useDisponibilidade(profissionalId, data, duracao);
  // Faixa de atendimento vem da própria grade do back-end
  const faixa = horarios?.length ? `de ${horarios[0].hora} às ${horarios[horarios.length - 1].hora}` : "do salão";

  function renderHorarios() {
    if (!profissionalId) return <EstadoVazio compacto>Escolha uma especialista para ver os horários.</EstadoVazio>;
    if (duracao === 0) return <EstadoVazio compacto>Escolha ao menos um procedimento para ver os horários.</EstadoVazio>;
    if (!data) return <EstadoVazio compacto>Escolha uma data.</EstadoVazio>;
    if (isLoading) return <EstadoVazio compacto>Buscando horários livres...</EstadoVazio>;
    if (isError) return <EstadoVazio compacto>Não foi possível carregar os horários.</EstadoVazio>;
    if (!horarios?.some((h) => h.disponivel)) {
      return <EstadoVazio compacto>Sem horários livres nesta data. Tente outro dia ou outra especialista.</EstadoVazio>;
    }

    return (
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
        {horarios.map((h) => {
          const ativo = h.hora === hora;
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
          );
        })}
      </div>
    );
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
  );
}
