import { useSearchParams } from "react-router-dom";
import { useAuth, CARGOS_LABEL } from "../../auth";
import { AppHeader, UsuarioLogado } from "../../../components/AppHeader";
import { BannerBoasVindas } from "../../../components/BannerBoasVindas";
import { primeiroNome } from "../../../lib/format";
import { MetricasCards } from "../components/MetricasCards";
import { AbasNav } from "../components/AbasNav";
import { ServicosTab } from "../components/servicos/ServicosTab";
import { EstoqueTab } from "../components/estoque/EstoqueTab";
import { UsuariosTab } from "../components/usuarios/UsuariosTab";
import { AgendaTab } from "../components/agenda/AgendaTab";
import type { Aba } from "../types/admin.types";

const ABAS_ADMIN: Aba[] = ["servicos", "estoque", "usuarios", "agenda"];
const ABAS_EQUIPE: Aba[] = ["agenda"]; // recepcionista e profissional

export default function AdminDashboardPage() {
  const { session } = useAuth();
  const isAdmin = session?.cargo === "admin";
  const abas = isAdmin ? ABAS_ADMIN : ABAS_EQUIPE;

  // A aba fica na URL (?aba=estoque): sobrevive ao recarregar e pode ser compartilhada
  const [params, setParams] = useSearchParams();
  const abaUrl = params.get("aba") as Aba | null;
  const aba: Aba = abaUrl && abas.includes(abaUrl) ? abaUrl : abas[0];

  function mudarAba(nova: Aba) {
    setParams({ aba: nova }, { replace: true });
  }

  return (
    <div className="min-h-screen bg-black text-stone-100">
      <AppHeader largura="7xl">
        <UsuarioLogado
          detalhe={
            <span className="text-[10px] uppercase tracking-[0.2em]">{session ? CARGOS_LABEL[session.cargo] : ""}</span>
          }
        />
      </AppHeader>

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

        {isAdmin && <MetricasCards onAbrirAba={mudarAba} />}

        {abas.length > 1 && <AbasNav abas={abas} ativa={aba} onMudar={mudarAba} />}

        <div role="tabpanel">
          {aba === "servicos" && <ServicosTab />}
          {aba === "estoque" && <EstoqueTab />}
          {aba === "usuarios" && <UsuariosTab />}
          {aba === "agenda" && <AgendaTab />}
        </div>
      </main>
    </div>
  );
}
