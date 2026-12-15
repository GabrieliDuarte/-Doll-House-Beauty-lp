import type { Aba } from "../types/admin.types";

const LABELS: Record<Aba, string> = {
  servicos: "Serviços",
  estoque: "Estoque / Produtos",
  usuarios: "Usuários & Equipe",
  agenda: "Agenda Geral",
};

interface AbasNavProps {
  abas: Aba[];
  ativa: Aba;
  onMudar: (aba: Aba) => void;
}

export function AbasNav({ abas, ativa, onMudar }: AbasNavProps) {
  return (
    <nav className="flex flex-wrap gap-2" role="tablist">
      {abas.map((aba) => (
        <button
          key={aba}
          role="tab"
          aria-selected={aba === ativa}
          onClick={() => onMudar(aba)}
          className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
            aba === ativa
              ? "bg-stone-100 border-stone-100 text-black"
              : "bg-black border-stone-800 text-stone-400 hover:border-stone-600 hover:text-stone-200"
          }`}
        >
          {LABELS[aba]}
        </button>
      ))}
    </nav>
  );
}
