import { useAuth } from "../../auth";

const CARGOS_LABEL: Record<string, string> = {
  admin: "Administrador",
  recepcionista: "Recepcionista",
  profissional: "Profissional / Especialista",
};

export default function DashboardPage() {
  const { session, signOut } = useAuth();

  const nomeUsuario = session?.nome || "Usuário";
  const cargoRaw = session?.cargo || session?.id_cargo || "";
  const cargoLabel = CARGOS_LABEL[cargoRaw] || "Colaborador";
  return (
    <div className="min-h-screen bg-black text-stone-100 p-8">
      {/* Cabeçalho do Painel */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center border-b border-stone-900 pb-6 mb-12 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400">Sistema Online</span>
          </div>
          <h1 className="font-serif text-3xl tracking-tight text-stone-100">Doll House Beauty</h1>
          <p className="text-xs uppercase tracking-[0.2em] text-stone-400">Painel de Gestão • Jurerê Internacional</p>
        </div>

        <div className="flex items-center gap-6 bg-stone-950 border border-stone-900 px-6 py-3 rounded-xl">
          <div className="flex flex-col text-right">
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400">{cargoLabel}</span>
            <span className="text-sm text-stone-200 font-medium">{nomeUsuario}</span>
          </div>
          <button
            onClick={signOut}
            className="border border-stone-800 hover:border-stone-600 text-stone-300 text-xs uppercase tracking-widest px-4 py-2 rounded-lg transition-colors cursor-pointer bg-black"
          >
            Sair
          </button>
        </div>
      </div>

      {/* Grid de Indicadores / Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-stone-950 border border-stone-900 p-6 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10 font-serif text-5xl">DH</div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400">Atendimentos Hoje</span>
          <h2 className="font-serif text-3xl text-stone-100 mt-2">12 Agendamentos</h2>
          <p className="text-xs text-stone-500 mt-1">Próximo horário às 14:00</p>
        </div>

        <div className="bg-stone-950 border border-stone-900 p-6 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10 font-serif text-5xl">JR</div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400">Faturamento Estimado</span>
          <h2 className="font-serif text-3xl text-stone-100 mt-2">R$ 4.850,00</h2>
          <p className="text-xs text-stone-500 mt-1">Meta diária em andamento</p>
        </div>

        <div className="bg-stone-950 border border-stone-900 p-6 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10 font-serif text-5xl">VIP</div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400">Clientes Atendidos</span>
          <h2 className="font-serif text-3xl text-stone-100 mt-2">8 Clientes VIP</h2>
          <p className="text-xs text-stone-500 mt-1">Satisfação de 100%</p>
        </div>
      </div>

      {/* Seção de Avisos do SENAI / Status */}
      <div className="max-w-7xl mx-auto bg-stone-950 border border-stone-900 p-8 rounded-xl">
        <h3 className="font-serif text-xl text-stone-100 mb-2">Módulo de Autenticação Ativo</h3>
        <p className="text-sm text-stone-400 font-light leading-relaxed">
          O sistema está protegido por rotas privadas e token de sessão. Podes testar o botão <strong className="text-stone-200">Sair</strong> acima para validar o bloqueio automático e o redirecionamento de volta para a tela de login.
        </p>
      </div>
    </div>
  );
}