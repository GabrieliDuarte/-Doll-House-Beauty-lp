import { useMemo } from "react";
import { useAuth } from "../../auth";
import {
  CalendarioMensal,
  PainelDia,
  agruparPorDia,
  emAberto,
  proximosAgendamentos,
  useCancelarAgendamento,
  useDiaSelecionado,
  useMeusAgendamentos,
  type Agendamento,
} from "../../agendamentos";
import { AppHeader, UsuarioLogado } from "../../../components/AppHeader";
import { BannerBoasVindas } from "../../../components/BannerBoasVindas";
import { ui } from "../../../components/ui";
import { getApiErrorMessage } from "../../../lib/api";
import { primeiroNome } from "../../../lib/format";
import { ResumoCards } from "../components/ResumoCards";

// O cliente só cancela atendimentos em aberto que ainda não aconteceram
const podeCancelar = (a: Agendamento) => emAberto(a) && new Date(a.data_hora).getTime() > Date.now();

export default function ClientePage() {
  const { session } = useAuth();
  const { dia, setDia, mes, setMes } = useDiaSelecionado();

  const { data: agendamentos = [], isLoading, isError } = useMeusAgendamentos();
  const cancelar = useCancelarAgendamento();

  const { porDia, diasMarcados } = useMemo(() => agruparPorDia(agendamentos), [agendamentos]);
  const futuros = useMemo(() => proximosAgendamentos(agendamentos), [agendamentos]);

  function confirmarCancelamento(a: Agendamento) {
    if (window.confirm("Deseja mesmo cancelar este atendimento?")) cancelar.mutate(a.id);
  }

  return (
    <div className="min-h-screen bg-black text-stone-100">
      <AppHeader largura="6xl">
        <UsuarioLogado detalhe={session?.email} />
      </AppHeader>

      <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-6">
        <BannerBoasVindas
          tag="Área do Cliente"
          titulo={`Olá, ${primeiroNome(session?.nome, "Cliente")}!`}
          descricao="Acompanhe seus atendimentos ou marque um novo horário com nossas especialistas."
        />

        {isError && (
          <p className="text-sm text-amber-200/90">Não foi possível carregar seus agendamentos. Tente recarregar a página.</p>
        )}

        <ResumoCards
          proximo={futuros[0]}
          agendados={isLoading ? 0 : futuros.length}
          total={isLoading ? 0 : agendamentos.length}
        />

        {/* Calendário + detalhes do dia */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
          <CalendarioMensal
            titulo="Meus Atendimentos Agendados"
            mes={mes}
            onMudarMes={setMes}
            diaSelecionado={dia}
            onSelecionarDia={setDia}
            diasMarcados={diasMarcados}
          />
          <PainelDia
            dia={dia}
            agendamentos={porDia.get(dia) ?? []}
            erro={cancelar.error ? getApiErrorMessage(cancelar.error, "Não foi possível cancelar.") : undefined}
            acoes={(a) => {
              const cancelando = cancelar.isPending && cancelar.variables === a.id;
              return (
                podeCancelar(a) && (
                  <button onClick={() => confirmarCancelamento(a)} disabled={cancelando} className={ui.btnPerigo}>
                    {cancelando ? "Cancelando..." : "Cancelar"}
                  </button>
                )
              );
            }}
          />
        </div>
      </main>
    </div>
  );
}
