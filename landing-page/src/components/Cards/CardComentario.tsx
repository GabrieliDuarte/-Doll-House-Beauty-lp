import { FiStar } from 'react-icons/fi';

interface CardComentarioProps {
  nome: string;
  servico: string;
  texto: string;
  local: string;
}

export function CardComentario({ nome, servico, texto, local }: CardComentarioProps) {
  return (
    <div className="bg-stone-950 border border-stone-800/80 p-8 rounded-2xl flex flex-col justify-between hover:border-stone-600 transition-colors duration-300">
      <div>
        <div className="flex items-center gap-1 text-amber-200/90 mb-6">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} className="fill-current text-xs" />
          ))}
        </div>
        <p className="font-serif text-stone-300 text-base leading-relaxed italic mb-8">
          "{texto}"
        </p>
      </div>

      <div className="border-t border-stone-900 pt-4">
        <h4 className="font-serif text-stone-100 text-sm tracking-wide mb-1">
          {nome}
        </h4>
        <div className="flex justify-between items-center text-[11px] uppercase tracking-wider text-stone-400 font-light">
          <span>{servico}</span>
          <span>{local}</span>
        </div>
      </div>
    </div>
  );
}