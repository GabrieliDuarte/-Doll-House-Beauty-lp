// Mensagem de carregando / erro / lista vazia
export function EstadoVazio({ children, compacto }: { children: string; compacto?: boolean }) {
  return (
    <p
      className={`text-sm text-stone-500 font-light border border-dashed border-stone-800 px-4 text-center ${
        compacto ? "rounded-lg py-6" : "rounded-xl py-10"
      }`}
    >
      {children}
    </p>
  );
}
