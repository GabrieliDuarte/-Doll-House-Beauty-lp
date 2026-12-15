import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { AppHeader } from "../../../components/AppHeader";
import { ui } from "../../../components/ui";
import { getApiErrorMessage } from "../../../lib/api";
import { chaveHoje, formatarDataHoraCurta, montarDataHora } from "../../../lib/format";
import { useProfissionais, useServicosAtivos } from "../hooks/use-catalogo";
import { useCriarAgendamento } from "../hooks/use-agendamentos";
import { useAuth, getHomePath } from "../../auth";
import { EtapaCard } from "../components/agendar/EtapaCard";
import { SelecaoProfissional } from "../components/agendar/SelecaoProfissional";
import { SelecaoCliente } from "../components/agendar/SelecaoCliente";
import { SelecaoServicos } from "../components/agendar/SelecaoServicos";
import { SelecaoHorario } from "../components/agendar/SelecaoHorario";
import { ResumoAgendamentoBar } from "../components/agendar/ResumoAgendamentoBar";

export default function AgendarPage() {
  const navigate = useNavigate();
  const { session } = useAuth();
  const ehEquipe = session?.cargo !== "cliente"; // equipe agenda em nome de uma cliente
  const voltarPara = ehEquipe ? "/dashboard?aba=agenda" : getHomePath(session?.cargo);
  const [clienteId, setClienteId] = useState<string | null>(null);
  const passo = ehEquipe ? 1 : 0; // desloca a numeração das etapas
  const [profissionalId, setProfissionalId] = useState<string | null>(null);
  const [servicoIds, setServicoIds] = useState<string[]>([]);
  const [data, setData] = useState(chaveHoje());
  const [hora, setHora] = useState<string | null>(null);

  const { data: servicos = [] } = useServicosAtivos();
  const { data: profissionais = [] } = useProfissionais();
  const { mutate: criar, isPending, error, reset } = useCriarAgendamento();

  const escolhidos = servicos.filter((s) => servicoIds.includes(s.id));
  const total = escolhidos.reduce((soma, s) => soma + s.preco, 0);
  const duracao = escolhidos.reduce((soma, s) => soma + s.duracao_minutos, 0);
  const profissional = profissionais.find((p) => p.id === profissionalId);

  // Qualquer mudança nas escolhas anteriores invalida o horário selecionado
  function limparHorario() {
    setHora(null);
    reset();
  }

  function escolherProfissional(id: string) {
    setProfissionalId(id);
    limparHorario();
  }

  function alternarServico(id: string) {
    setServicoIds((atual) => (atual.includes(id) ? atual.filter((s) => s !== id) : [...atual, id]));
    limparHorario();
  }

  function mudarData(novaData: string) {
    setData(novaData);
    limparHorario();
  }

  const podeConfirmar = (!ehEquipe || !!clienteId) && !!profissionalId && escolhidos.length > 0 && !!data && !!hora;

  function confirmar() {
    if (!podeConfirmar) return;
    criar(
      {
        cliente_id: ehEquipe ? clienteId! : undefined,
        profissional_id: profissionalId!,
        servico_ids: servicoIds,
        data_hora: montarDataHora(data, hora!),
      },
      {
        onSuccess: () => navigate(voltarPara, { replace: true, state: { dataSelecionada: data } }),
        onError: () => setHora(null), // o horário pode ter sido ocupado: a grade é recarregada
      }
    );
  }

  const detalhe = [profissional?.nome, hora && formatarDataHoraCurta(montarDataHora(data, hora))]
    .filter(Boolean)
    .join(" • ");

  return (
    <div className="min-h-screen bg-black text-stone-100 flex flex-col">
      <AppHeader largura="5xl">
        <Link to={voltarPara} className={`${ui.btnSecundario} flex items-center gap-2 text-xs px-4`}>
          <FiArrowLeft /> Voltar ao painel
        </Link>
      </AppHeader>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 flex flex-col gap-6">
        <div className="mb-2">
          <h1 className="font-serif text-4xl tracking-tight text-stone-100">Novo Agendamento</h1>
          <p className="text-sm text-stone-400 font-light mt-2">
            Escolha a especialista, os procedimentos, a data e o melhor horário.
          </p>
        </div>

        {ehEquipe && (
          <EtapaCard numero={1} titulo="Escolha a Cliente" concluida={!!clienteId}>
            <SelecaoCliente selecionada={clienteId} onSelecionar={setClienteId} />
          </EtapaCard>
        )}

        <EtapaCard numero={1 + passo} titulo="Escolha a Especialista" concluida={!!profissionalId}>
          <SelecaoProfissional selecionada={profissionalId} onSelecionar={escolherProfissional} />
        </EtapaCard>

        <EtapaCard
          numero={2 + passo}
          titulo="Escolha os Procedimentos"
          descricao="Você pode combinar mais de um procedimento no mesmo atendimento."
          concluida={escolhidos.length > 0}
        >
          <SelecaoServicos selecionados={servicoIds} onAlternar={alternarServico} />
        </EtapaCard>

        <EtapaCard numero={3 + passo} titulo="Escolha a Data e o Horário" concluida={!!hora}>
          <SelecaoHorario
            profissionalId={profissionalId}
            duracao={duracao}
            data={data}
            onMudarData={mudarData}
            hora={hora}
            onSelecionarHora={(h) => {
              setHora(h);
              reset();
            }}
          />
        </EtapaCard>
      </main>

      <ResumoAgendamentoBar
        total={total}
        duracao={duracao}
        quantidade={escolhidos.length}
        detalhe={detalhe}
        podeConfirmar={podeConfirmar}
        confirmando={isPending}
        erro={error ? getApiErrorMessage(error, "Não foi possível confirmar o agendamento.") : undefined}
        onConfirmar={confirmar}
      />
    </div>
  );
}
