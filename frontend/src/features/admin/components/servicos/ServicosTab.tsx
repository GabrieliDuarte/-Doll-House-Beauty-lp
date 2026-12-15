import { useState } from "react";
import { FiClock } from "react-icons/fi";
import type { Servico } from "../../../agendamentos";
import { ui } from "../../../../components/ui";
import { getApiErrorMessage } from "../../../../lib/api";
import { formatarDuracao, formatarMoeda } from "../../../../lib/format";
import { useExcluirServico, useSalvarServico, useServicosAdmin } from "../../hooks/use-admin";
import { AtivoBadge } from "../AtivoBadge";
import { CabecalhoAba } from "../CabecalhoAba";
import { EstadoVazio } from "../../../../components/EstadoVazio";
import { ServicoFormModal } from "./ServicoFormModal";

export function ServicosTab() {
  const { data: servicos, isLoading, isError } = useServicosAdmin();
  const alternar = useSalvarServico();
  const excluir = useExcluirServico();
  const [editando, setEditando] = useState<Servico | null | undefined>(undefined); // undefined = modal fechado
  const erroAcao = alternar.error || excluir.error;

  function confirmarExclusao(s: Servico) {
    if (window.confirm(`Excluir o serviço "${s.nome}"? Esta ação não pode ser desfeita.`)) {
      alternar.reset();
      excluir.mutate(s.id);
    }
  }

  return (
    <section>
      <CabecalhoAba
        titulo="Serviços"
        descricao="Catálogo de procedimentos exibido para as clientes no agendamento."
        acao={
          <button onClick={() => setEditando(null)} className={ui.btnPrimario}>
            + Novo Serviço
          </button>
        }
      />

      {erroAcao && <p className={`${ui.erro} mb-4`}>{getApiErrorMessage(erroAcao, "Não foi possível concluir a ação.")}</p>}

      {isLoading ? (
        <EstadoVazio>Carregando serviços...</EstadoVazio>
      ) : isError ? (
        <EstadoVazio>Não foi possível carregar os serviços.</EstadoVazio>
      ) : !servicos?.length ? (
        <EstadoVazio>Nenhum serviço cadastrado ainda.</EstadoVazio>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {servicos.map((s) => (
            <article key={s.id} className={`${ui.card} p-6 flex flex-col gap-3 ${s.ativo ? "" : "opacity-60"}`}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-xl text-stone-100">{s.nome}</h3>
                <AtivoBadge ativo={s.ativo} />
              </div>
              {s.descricao && <p className="text-sm text-stone-400 font-light leading-relaxed">{s.descricao}</p>}
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs text-stone-500">
                  <FiClock /> {formatarDuracao(s.duracao_minutos)}
                </span>
                <span className="font-serif text-lg text-stone-100">{formatarMoeda(s.preco)}</span>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-stone-900 pt-4">
                <button onClick={() => setEditando(s)} className={ui.btnSecundario}>
                  Editar
                </button>
                <button
                  onClick={() => {
                    excluir.reset();
                    alternar.mutate({ id: s.id, dados: { ativo: !s.ativo } });
                  }}
                  disabled={alternar.isPending}
                  className={ui.btnSecundario}
                >
                  {s.ativo ? "Inativar" : "Ativar"}
                </button>
                <button onClick={() => confirmarExclusao(s)} disabled={excluir.isPending} className={ui.btnPerigo}>
                  Excluir
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {editando !== undefined && <ServicoFormModal servico={editando} onFechar={() => setEditando(undefined)} />}
    </section>
  );
}
