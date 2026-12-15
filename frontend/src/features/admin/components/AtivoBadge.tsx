export function AtivoBadge({ ativo }: { ativo: boolean }) {
  return (
    <span
      className={`border rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-[0.15em] ${
        ativo ? "border-emerald-400/30 text-emerald-300/90" : "border-stone-700 text-stone-500"
      }`}
    >
      {ativo ? "Ativo" : "Inativo"}
    </span>
  );
}
