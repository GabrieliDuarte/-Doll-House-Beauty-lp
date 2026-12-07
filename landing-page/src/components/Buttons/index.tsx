import type { ReactNode } from 'react';

interface BotaoProps {
  href: string;
  children: ReactNode;
  variante?: 'primario' | 'secundario';
  className?: string;
}

export function Botao({ href, children, variante = 'secundario', className = '' }: BotaoProps) {
  const base = 'cursor-pointer inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300';
  
  const estilos = {
    primario: 'bg-stone-100 text-black hover:bg-white',
    secundario: 'border border-stone-700 text-stone-100 hover:bg-stone-100 hover:text-black',
  };

  return (
    <a href={href} className={`${base} ${estilos[variante]} ${className}`}>
      {children}
    </a>
  );
}