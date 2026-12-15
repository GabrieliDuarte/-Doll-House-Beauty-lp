export const ui = {
  btnPrimario:
    "bg-stone-100 hover:bg-white text-black font-medium text-xs uppercase tracking-[0.2em] rounded-lg px-5 py-3 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer",
  btnSecundario:
    "border border-stone-800 hover:border-stone-600 text-stone-300 text-[10px] uppercase tracking-widest px-3 py-2 rounded-lg transition-colors cursor-pointer bg-black disabled:opacity-40 disabled:cursor-not-allowed",
  btnPerigo:
    "border border-stone-800 hover:border-red-400/50 hover:text-red-300 text-stone-400 text-[10px] uppercase tracking-widest px-3 py-2 rounded-lg transition-colors cursor-pointer bg-black disabled:opacity-40 disabled:cursor-not-allowed",
  input:
    "w-full bg-black border border-stone-800 rounded-lg px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-stone-500 transition-colors [color-scheme:dark]",
  label: "text-stone-300 text-xs uppercase tracking-wider font-medium",
  selectCompacto:
    "bg-black border border-stone-800 rounded-lg px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-stone-500 disabled:opacity-50 [color-scheme:dark]",
  card: "bg-stone-950 border border-stone-900 rounded-xl",
  tag: "text-[10px] uppercase tracking-[0.3em] text-stone-400",
  erro: "text-xs text-amber-200/90",
  opcao: (ativa: boolean) =>
    `rounded-xl border text-left transition-colors cursor-pointer ${
      ativa ? "border-stone-100 bg-stone-900" : "border-stone-800 bg-black hover:border-stone-600"
    }`,
  escolha: (ativa: boolean) =>
    `rounded-lg border transition-colors cursor-pointer ${
      ativa ? "bg-stone-100 border-stone-100 text-black" : "bg-black border-stone-800 text-stone-300 hover:border-stone-600"
    }`,
}
