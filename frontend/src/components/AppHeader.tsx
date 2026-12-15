import type { ReactNode } from "react";
import { useAuth } from "../features/auth";
import { Logo } from "./Logo";
import { ui } from "./ui";

const LARGURAS = { "5xl": "max-w-5xl", "6xl": "max-w-6xl", "7xl": "max-w-7xl" } as const;

// Topo das telas logadas: logo à esquerda e uma ação à direita
export function AppHeader({ largura, children }: { largura: keyof typeof LARGURAS; children: ReactNode }) {
  return (
    <header className="border-b border-stone-900 bg-black">
      <div className={`${LARGURAS[largura]} mx-auto px-6 py-5 flex items-center justify-between gap-4`}>
        <Logo />
        {children}
      </div>
    </header>
  );
}

// Nome do usuário logado + uma linha de detalhe (e-mail ou perfil) + botão Sair
export function UsuarioLogado({ detalhe }: { detalhe: ReactNode }) {
  const { session, signOut } = useAuth();

  return (
    <div className="flex items-center gap-5">
      <div className="hidden sm:flex flex-col text-right">
        <span className="text-sm text-stone-200 font-medium">{session?.nome}</span>
        <span className="text-xs text-stone-500">{detalhe}</span>
      </div>
      <button onClick={signOut} className={`${ui.btnSecundario} text-xs px-4`}>
        Sair
      </button>
    </div>
  );
}
