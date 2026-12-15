import type { FormEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../../../components/Logo";
import { ui } from "../../../components/ui";

interface AuthLayoutProps {
  titulo: string;
  subtitulo: string;
  onSubmit: () => void;
  erro?: string;
  botao: string;
  enviando: boolean;
  rodape: { texto: string; link: string; rotulo: string };
  children: ReactNode; // campos do formulário
}

// Moldura comum das telas de login e cadastro
export function AuthLayout({ titulo, subtitulo, onSubmit, erro, botao, enviando, rodape, children }: AuthLayoutProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 py-8 text-stone-100">
      <Logo />

      <div className="text-center mt-12 mb-10">
        <h1 className="font-serif text-3xl font-normal tracking-tight text-stone-100 mb-2">{titulo}</h1>
        <p className="text-stone-400 text-sm font-light">{subtitulo}</p>
      </div>

      <form onSubmit={handleSubmit} className={`${ui.card} w-full max-w-sm flex flex-col gap-5 p-8 shadow-2xl`}>
        {children}

        {erro && <p className={`${ui.erro} font-light`}>{erro}</p>}

        <button type="submit" disabled={enviando} className={`${ui.btnPrimario} py-3.5 mt-2`}>
          {botao}
        </button>
      </form>

      <div className="flex items-center gap-2 mt-8 text-xs text-stone-400">
        <p>{rodape.texto}</p>
        <Link to={rodape.link} className="text-stone-200 underline font-medium hover:text-white transition-colors">
          {rodape.rotulo}
        </Link>
      </div>
    </div>
  );
}
