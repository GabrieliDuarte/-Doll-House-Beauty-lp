import { useEffect } from "react";
import type { ReactNode } from "react";
import { FiX } from "react-icons/fi";

interface ModalProps {
  titulo: string;
  onFechar: () => void;
  children: ReactNode;
}

// Montado só quando aberto (fecha com Esc ou clique fora)
export function Modal({ titulo, onFechar, children }: ModalProps) {
  useEffect(() => {
    const fecharComEsc = (e: KeyboardEvent) => e.key === "Escape" && onFechar();
    window.addEventListener("keydown", fecharComEsc);
    return () => window.removeEventListener("keydown", fecharComEsc);
  }, [onFechar]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onFechar()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-stone-950 border border-stone-800 rounded-xl p-6 md:p-8 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl text-stone-100">{titulo}</h2>
          <button onClick={onFechar} className="text-stone-500 hover:text-stone-200 cursor-pointer p-1" aria-label="Fechar">
            <FiX size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
