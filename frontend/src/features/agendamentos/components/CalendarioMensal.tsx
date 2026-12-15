import type { ReactNode } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { chaveHoje, montarChave } from "../../../lib/format";
import { mesDaChave, type MesAno } from "../utils/calendario";

interface CalendarioMensalProps {
  titulo: string;
  mes: MesAno;
  onMudarMes: (mes: MesAno) => void;
  diaSelecionado: string; // AAAA-MM-DD
  onSelecionarDia: (chave: string) => void;
  diasMarcados: Set<string>; // dias com agendamento
  legenda?: string;
  acoes?: ReactNode; // ex.: filtro por profissional no painel admin
}

const DIAS_SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function CalendarioMensal({
  titulo,
  mes,
  onMudarMes,
  diaSelecionado,
  onSelecionarDia,
  diasMarcados,
  legenda = "Com horário marcado",
  acoes,
}: CalendarioMensalProps) {
  const hoje = chaveHoje();
  const primeiroDiaSemana = new Date(mes.ano, mes.mes, 1).getDay();
  const totalDias = new Date(mes.ano, mes.mes + 1, 0).getDate();
  const celulas: (number | null)[] = [
    ...Array<null>(primeiroDiaSemana).fill(null),
    ...Array.from({ length: totalDias }, (_, i) => i + 1),
  ];
  while (celulas.length % 7 !== 0) celulas.push(null);

  const nomeMes = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(
    new Date(mes.ano, mes.mes, 1)
  );

  function navegar(delta: number) {
    const d = new Date(mes.ano, mes.mes + delta, 1);
    onMudarMes({ ano: d.getFullYear(), mes: d.getMonth() });
  }

  function irParaHoje() {
    onMudarMes(mesDaChave(hoje));
    onSelecionarDia(hoje);
  }

  const botaoNav =
    "border border-stone-800 hover:border-stone-600 text-stone-300 rounded-lg transition-colors cursor-pointer bg-black";

  return (
    <section className="bg-stone-950 border border-stone-900 rounded-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-serif text-2xl text-stone-100">{titulo}</h2>
          <p className="text-xs uppercase tracking-[0.2em] text-stone-500 mt-1 capitalize">{nomeMes}</p>
        </div>

        <div className="flex items-center gap-2">
          {acoes}
          <button onClick={() => navegar(-1)} className={`${botaoNav} p-2`} aria-label="Mês anterior">
            <FiChevronLeft />
          </button>
          <button onClick={irParaHoje} className={`${botaoNav} px-3 py-1.5 text-xs uppercase tracking-widest`}>
            Hoje
          </button>
          <button onClick={() => navegar(1)} className={`${botaoNav} p-2`} aria-label="Próximo mês">
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center">
        {DIAS_SEMANA.map((d) => (
          <span key={d} className="text-[10px] uppercase tracking-[0.2em] text-stone-500 pb-2">
            {d}
          </span>
        ))}

        {celulas.map((dia, i) => {
          if (dia === null) return <span key={`vazio-${i}`} />;

          const chave = montarChave(mes.ano, mes.mes, dia);
          const selecionado = chave === diaSelecionado;
          const marcado = diasMarcados.has(chave);
          const ehHoje = chave === hoje;

          const estilo = selecionado
            ? "bg-stone-100 text-black border-stone-100"
            : marcado
              ? "bg-stone-900 text-stone-100 border-stone-600 hover:border-stone-400"
              : "bg-black text-stone-400 border-stone-900 hover:border-stone-700";

          return (
            <button
              key={chave}
              onClick={() => onSelecionarDia(chave)}
              className={`relative aspect-square rounded-lg border text-sm transition-colors cursor-pointer ${estilo} ${
                ehHoje && !selecionado ? "ring-1 ring-stone-500" : ""
              }`}
              aria-pressed={selecionado}
              aria-label={`${dia}${marcado ? ", com horário marcado" : ""}`}
            >
              {dia}
              {marcado && (
                <span
                  className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                    selecionado ? "bg-black" : "bg-doll-gold"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 mt-5 text-xs text-stone-500">
        <span className="w-2 h-2 rounded-full bg-doll-gold" />
        {legenda}
      </div>
    </section>
  );
}
