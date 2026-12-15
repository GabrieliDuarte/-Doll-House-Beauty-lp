import type { Agendamento } from "../../agendamentos";
import { CardMetrica } from "../../../components/CardMetrica";
import { formatarDataHoraCurta } from "../../../lib/format";

interface ResumoCardsProps {
  proximo?: Agendamento;
  agendados: number;
  total: number;
}

export function ResumoCards({ proximo, agendados, total }: ResumoCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <CardMetrica
        rotulo="Próximo Atendimento"
        valor={proximo ? formatarDataHoraCurta(proximo.data_hora) : "Nenhum marcado"}
        detalhe={proximo ? `${proximo.servicos.map((s) => s.nome).join(", ")} • ${proximo.profissional_nome}` : undefined}
      />
      <CardMetrica
        rotulo="Atendimentos Agendados"
        valor={String(agendados)}
        detalhe={agendados === 1 ? "horário futuro" : "horários futuros"}
      />
      <CardMetrica rotulo="Total no Histórico" valor={String(total)} detalhe="agendamentos no total" />
    </div>
  );
}
