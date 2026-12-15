import { FiBox, FiCalendar, FiScissors, FiUsers } from "react-icons/fi";
import { CardMetrica } from "../../../components/CardMetrica";
import { formatarMoeda, qtd } from "../../../lib/format";
import { useResumo } from "../hooks/use-admin";
import type { Aba } from "../types/admin.types";

export function MetricasCards({ onAbrirAba }: { onAbrirAba: (aba: Aba) => void }) {
  const { data: r } = useResumo();
  const v = (valor: number | string | undefined) => (valor === undefined ? "—" : String(valor));
  const carregando = "carregando...";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <CardMetrica
        icone={<FiScissors />}
        rotulo="Serviços"
        valor={v(r?.servicos.total)}
        detalhe={r ? `${qtd(r.servicos.ativos, "ativo", "ativos")} no catálogo` : carregando}
        onClick={() => onAbrirAba("servicos")}
      />
      <CardMetrica
        icone={<FiBox />}
        rotulo="Estoque / Produtos"
        valor={v(r?.estoque.total)}
        detalhe={
          r ? (r.estoque.baixo > 0 ? `${qtd(r.estoque.baixo, "item", "itens")} com estoque baixo` : "nenhum item em falta") : carregando
        }
        alerta={!!r && r.estoque.baixo > 0}
        onClick={() => onAbrirAba("estoque")}
      />
      <CardMetrica
        icone={<FiCalendar />}
        rotulo="Agendamentos"
        valor={v(r && formatarMoeda(r.faturamento.mes))}
        detalhe={r ? `faturado no mês • ${r.agendamentos.hoje} hoje • ${qtd(r.agendamentos.futuros, "futuro", "futuros")}` : carregando}
        onClick={() => onAbrirAba("agenda")}
      />
      <CardMetrica
        icone={<FiUsers />}
        rotulo="Usuários & Equipe"
        valor={v(r?.usuarios.total)}
        detalhe={r ? `${qtd(r.usuarios.profissionais, "profissional", "profissionais")} • ${qtd(r.usuarios.clientes, "cliente", "clientes")}` : carregando}
        onClick={() => onAbrirAba("usuarios")}
      />
    </div>
  );
}
