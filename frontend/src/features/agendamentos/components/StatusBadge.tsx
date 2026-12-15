import type { StatusAgendamento } from "../types/agendamento.types";

const ESTILOS: Record<StatusAgendamento, { label: string; classe: string }> = {
  pendente: { label: "Pendente", classe: "border-amber-300/30 text-amber-200/90" },
  confirmado: { label: "Confirmado", classe: "border-emerald-400/30 text-emerald-300/90" },
  concluido: { label: "Concluído", classe: "border-stone-600 text-stone-300" },
  cancelado: { label: "Cancelado", classe: "border-red-400/30 text-red-300/80" },
};

export function StatusBadge({ status }: { status: StatusAgendamento }) {
  const { label, classe } = ESTILOS[status];
  return (
    <span className={`border rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-[0.15em] ${classe}`}>
      {label}
    </span>
  );
}
