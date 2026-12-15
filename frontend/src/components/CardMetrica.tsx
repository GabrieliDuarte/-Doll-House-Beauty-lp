import type { ReactNode } from "react";
import { ui } from "./ui";

interface CardMetricaProps {
  rotulo: string;
  valor: string;
  detalhe?: string;
  icone?: ReactNode;
  alerta?: boolean;
  onClick?: () => void; // clicável no painel admin (abre a aba)
}

export function CardMetrica({ rotulo, valor, detalhe, icone, alerta, onClick }: CardMetricaProps) {
  const conteudo = (
    <>
      <div className="flex items-center justify-between">
        <span className={ui.tag}>{rotulo}</span>
        {icone && <span className="text-stone-600">{icone}</span>}
      </div>
      <span className="font-serif text-3xl text-stone-100 truncate">{valor}</span>
      {detalhe && (
        <span className={`text-xs truncate ${alerta ? "text-amber-200/90" : "text-stone-500"}`}>{detalhe}</span>
      )}
    </>
  );
  const classe = `${ui.card} p-6 text-left flex flex-col gap-2 min-w-0`;

  return onClick ? (
    <button onClick={onClick} className={`${classe} hover:border-stone-700 transition-colors cursor-pointer`}>
      {conteudo}
    </button>
  ) : (
    <div className={classe}>{conteudo}</div>
  );
}
