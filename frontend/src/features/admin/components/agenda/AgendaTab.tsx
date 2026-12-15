import { useMemo, useState } from "react";
import {
  CalendarioMensal,
  PainelDia,
  agruparPorDia,
  emAberto,
  useDiaSelecionado,
  useProfissionais,
  type Agendamento,
  type MesAno,
} from "../../../agendamentos";
import { useAuth } from "../../../auth";
import { ui } from "../../../../components/ui";
import { getApiErrorMessage } from "../../../../lib/api";
import { formatarMoeda, montarChave, montarDataHora } from "../../../../lib/format";
import { useAgendaGeral, useCancelarAgendamentoAdmin } from "../../hooks/use-admin";
import { ConcluirModal } from "./ConcluirModal";

function intervaloDoMes({ ano, mes }: MesAno) {
  const proximo = new Date(ano, mes + 1, 1);
  return {
    de: montarDataHora(montarChave(ano, mes, 1), "00:00"),
    ate: montarDataHora(montarChave(proximo.getFullYear(), proximo.getMonth(), 1), "00:00"),
  };
}

const previsto = (ativos: Agendamento[]) =>
  `${formatarMoeda(ativos.reduce((soma, a) => soma + a.valor_total, 0))} previstos`;

export function AgendaTab() {
  const { session } = useAuth();
  const souProfissional = session?.cargo === "profissional";

  const { dia, setDia, mes, setMes } = useDiaSelecionado();
  const [filtroProfissional, setFiltroProfissional] = useState("");
  const [concluindo, setConcluindo] = useState<Agendamento | null>(null);

  // Profissional vê apenas a própria agenda (o back-end também restringe)
  const profissionalId = souProfissional ? session!.id : filtroProfissional;
  const { data: profissionais = [] } = useProfissionais();
  const { data: agendamentos = [], isLoading, isError } = useAgendaGeral({ ...intervaloDoMes(mes), profissionalId });
  const cancelar = useCancelarAgendamentoAdmin();

  const { porDia, diasMarcados } = useMemo(() => agruparPorDia(agendamentos), [agendamentos]);

  function confirmarCancelamento(a: Agendamento) {
    if (window.confirm(`Cancelar o atendimento de ${a.cliente_nome}?`)) cancelar.mutate(a.id);
  }

  const filtro = souProfissional ? undefined : (
    <select
      value={filtroProfissional}
      onChange={(e) => setFiltroProfissional(e.target.value)}
      aria-label="Filtrar por profissional"
      className={ui.selectCompacto}
    >
      <option value="">Todas as profissionais</option>
      {profissionais.map((p) => (
        <option key={p.id} value={p.id}>
          {p.nome}
        </option>
      ))}
    </select>
  );

  return (
    <section className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
      <CalendarioMensal
        titulo={souProfissional ? "Minha Agenda" : "Agenda Geral do Salão"}
        mes={mes}
        onMudarMes={setMes}
        diaSelecionado={dia}
        onSelecionarDia={setDia}
        diasMarcados={diasMarcados}
        acoes={filtro}
      />

      <PainelDia
        dia={dia}
        agendamentos={porDia.get(dia) ?? []}
        mostrarCliente
        extra={previsto}
        estado={isLoading ? "Carregando agenda..." : isError ? "Não foi possível carregar a agenda." : undefined}
        erro={cancelar.error ? getApiErrorMessage(cancelar.error, "Não foi possível cancelar.") : undefined}
        acoes={(a) =>
          emAberto(a) && (
            <>
              <button onClick={() => setConcluindo(a)} className={ui.btnSecundario}>
                Concluir
              </button>
              <button
                onClick={() => confirmarCancelamento(a)}
                disabled={cancelar.isPending && cancelar.variables === a.id}
                className={ui.btnPerigo}
              >
                Cancelar
              </button>
            </>
          )
        }
      />

      {concluindo && <ConcluirModal agendamento={concluindo} onFechar={() => setConcluindo(null)} />}
    </section>
  );
}
