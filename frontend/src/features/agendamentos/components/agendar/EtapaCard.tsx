import type { ReactNode } from "react";
import { ui } from "../../../../components/ui";

interface EtapaCardProps {
  numero: number;
  titulo: string;
  descricao?: string;
  concluida?: boolean;
  children: ReactNode;
}

export function EtapaCard({ numero, titulo, descricao, concluida, children }: EtapaCardProps) {
  return (
    <section className={`${ui.card} p-6 md:p-8`}>
      <header className="flex items-start gap-4 mb-6">
        <span
          className={`w-9 h-9 shrink-0 rounded-full border flex items-center justify-center font-serif text-sm transition-colors ${
            concluida ? "bg-stone-100 border-stone-100 text-black" : "border-stone-700 text-stone-300"
          }`}
        >
          {numero}
        </span>
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-500">Etapa {numero}</span>
          <h2 className="font-serif text-2xl text-stone-100">{titulo}</h2>
          {descricao && <p className="text-sm text-stone-400 font-light mt-1">{descricao}</p>}
        </div>
      </header>
      {children}
    </section>
  );
}
