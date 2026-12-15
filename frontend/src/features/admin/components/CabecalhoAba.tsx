import type { ReactNode } from "react";

export function CabecalhoAba({ titulo, descricao, acao }: { titulo: string; descricao: string; acao?: ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
      <div>
        <h2 className="font-serif text-2xl text-stone-100">{titulo}</h2>
        <p className="text-sm text-stone-500 font-light mt-1">{descricao}</p>
      </div>
      {acao}
    </div>
  );
}
