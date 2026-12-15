import { useProfissionais } from "../../hooks/use-catalogo";
import { EstadoVazio } from "../../../../components/EstadoVazio";
import { ui } from "../../../../components/ui";

interface SelecaoProfissionalProps {
  selecionada: string | null;
  onSelecionar: (id: string) => void;
}

function iniciais(nome: string) {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export function SelecaoProfissional({ selecionada, onSelecionar }: SelecaoProfissionalProps) {
  const { data: profissionais, isLoading, isError } = useProfissionais();

  if (isLoading) return <EstadoVazio compacto>Carregando especialistas...</EstadoVazio>;
  if (isError) return <EstadoVazio compacto>Não foi possível carregar as especialistas.</EstadoVazio>;
  if (!profissionais?.length) {
    return <EstadoVazio compacto>Ainda não há especialistas disponíveis para agendamento. Volte em breve!</EstadoVazio>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {profissionais.map((p) => {
        const ativa = p.id === selecionada;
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
        );
      })}
    </div>
  );
}
