import { useSearchParams } from "react-router-dom"
import { FiBox, FiCalendar, FiScissors, FiUsers } from "react-icons/fi"
import { BannerBoasVindas, CabecalhoApp, UsuarioLogado } from "../../components/CabecalhoApp"
import { CardMetrica } from "../../components/Elementos"
import { formatarMoeda, primeiroNome, qtd } from "../../lib/format"
import { CARGOS_LABEL, useAuth } from "../auth/sessao"
import { useResumo } from "./api"
import { AgendaTab } from "./AgendaTab"
import { EstoqueTab } from "./EstoqueTab"
import { ServicosTab } from "./ServicosTab"
import { UsuariosTab } from "./UsuariosTab"
import type { Aba } from "./tipos"

const ABAS: Record<Aba, string> = {
  servicos: "Serviços",
  estoque: "Estoque / Produtos",
  usuarios: "Usuários & Equipe",
  agenda: "Agenda Geral",
}

const ABAS_ADMIN: Aba[] = ["servicos", "estoque", "usuarios", "agenda"]
const ABAS_EQUIPE: Aba[] = ["agenda"]

function Metricas({ onAbrirAba }: { onAbrirAba: (aba: Aba) => void }) {
  const { data: r } = useResumo()
  const carregando = "carregando..."

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <CardMetrica
        icone={<FiScissors />}
        rotulo="Serviços"
        valor={r ? String(r.servicos.total) : "—"}
        detalhe={r ? `${qtd(r.servicos.ativos, "ativo", "ativos")} no catálogo` : carregando}
        onClick={() => onAbrirAba("servicos")}
      />
      <CardMetrica
        icone={<FiBox />}
        rotulo="Estoque / Produtos"
        valor={r ? String(r.estoque.total) : "—"}
        detalhe={
          !r ? carregando : r.estoque.baixo > 0 ? `${qtd(r.estoque.baixo, "item", "itens")} com estoque baixo` : "nenhum item em falta"
        }
        alerta={!!r && r.estoque.baixo > 0}
        onClick={() => onAbrirAba("estoque")}
      />
      <CardMetrica
        icone={<FiCalendar />}
        rotulo="Agendamentos"
        valor={r ? formatarMoeda(r.faturamento.mes) : "—"}
        detalhe={
          r ? `faturado no mês • ${r.agendamentos.hoje} hoje • ${qtd(r.agendamentos.futuros, "futuro", "futuros")}` : carregando
        }
        onClick={() => onAbrirAba("agenda")}
      />
      <CardMetrica
        icone={<FiUsers />}
        rotulo="Usuários & Equipe"
        valor={r ? String(r.usuarios.total) : "—"}
        detalhe={
          r
            ? `${qtd(r.usuarios.profissionais, "profissional", "profissionais")} • ${qtd(r.usuarios.clientes, "cliente", "clientes")}`
            : carregando
        }
        onClick={() => onAbrirAba("usuarios")}
      />
    </div>
  )
}

export function AdminPage() {
  const { session } = useAuth()
  const isAdmin = session?.cargo === "admin"
  const abas = isAdmin ? ABAS_ADMIN : ABAS_EQUIPE

  const [params, setParams] = useSearchParams()
  const abaUrl = params.get("aba") as Aba | null
  const aba = abaUrl && abas.includes(abaUrl) ? abaUrl : abas[0]
  const mudarAba = (nova: Aba) => setParams({ aba: nova }, { replace: true })

  return (
    <div className="min-h-screen bg-black text-stone-100">
      <CabecalhoApp largura="7xl">
        <UsuarioLogado
          detalhe={<span className="text-[10px] uppercase tracking-[0.2em]">{session && CARGOS_LABEL[session.cargo]}</span>}
        />
      </CabecalhoApp>

      <main className="max-w-7xl mx-auto px-6 py-10 flex flex-col gap-6">
        {isAdmin ? (
          <BannerBoasVindas
            tag="Painel Administrativo"
            titulo="Olá, Administrador!"
            descricao="Gerencie serviços, estoque, equipe e a agenda do salão em um só lugar."
          />
        ) : (
          <BannerBoasVindas
            tag="Painel da Equipe"
            titulo={`Olá, ${primeiroNome(session?.nome)}!`}
            descricao="Acompanhe a agenda do salão e registre os atendimentos do dia."
          />
        )}

        {isAdmin && <Metricas onAbrirAba={mudarAba} />}

        {abas.length > 1 && (
          <nav className="flex flex-wrap gap-2" role="tablist">
            {abas.map((a) => (
              <button
                key={a}
                role="tab"
                aria-selected={a === aba}
                onClick={() => mudarAba(a)}
                className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  a === aba
                    ? "bg-stone-100 border-stone-100 text-black"
                    : "bg-black border-stone-800 text-stone-400 hover:border-stone-600 hover:text-stone-200"
                }`}
              >
                {ABAS[a]}
              </button>
            ))}
          </nav>
        )}

        <div role="tabpanel">
          {aba === "servicos" && <ServicosTab />}
          {aba === "estoque" && <EstoqueTab />}
          {aba === "usuarios" && <UsuariosTab />}
          {aba === "agenda" && <AgendaTab />}
        </div>
      </main>
    </div>
  )
}
