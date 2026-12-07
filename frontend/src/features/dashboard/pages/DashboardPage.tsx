import { useAuth } from "../../auth";

export default function DashboardPage() {
  const { session, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-black text-stone-100 p-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center border-b border-stone-900 pb-6 mb-12">
        <div>
          <h1 className="font-serif text-2xl tracking-tight">Doll House Beauty</h1>
          <p className="text-xs uppercase tracking-[0.2em] text-stone-400">Painel de Gestão • Jurerê</p>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-sm text-stone-300 font-light">Olá, <strong className="font-normal text-white">{session?.nome}</strong></span>
          <button
            onClick={signOut}
            className="border border-stone-800 hover:border-stone-600 text-stone-300 text-xs uppercase tracking-widest px-4 py-2 rounded-lg transition-colors cursor-pointer"
          >
            Sair
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-stone-950 border border-stone-900 p-6 rounded-xl">
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400">Status do Sistema</span>
          <h2 className="font-serif text-xl text-stone-100 mt-2">Conectado com Sucesso</h2>
          <p className="text-xs text-stone-500 mt-1">Sessão ativa e segura por Token.</p>
        </div>
      </div>
    </div>
  );
}