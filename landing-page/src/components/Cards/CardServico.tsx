import { FiArrowUpRight } from 'react-icons/fi';

interface CardServicoProps {
  titulo: string;
  categoria: string;
  imagem: string;
  onClick?: () => void;
}

export function CardServico({ titulo, categoria, imagem, onClick }: CardServicoProps) {
  return (
    <div onClick={onClick} className="group cursor-pointer">
      <div className="relative h-96 rounded-xl overflow-hidden mb-4 border border-stone-800">
        <img 
          src={imagem} 
          alt={titulo} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0" 
        />
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 backdrop-blur-xs border border-stone-700 flex items-center justify-center text-stone-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <FiArrowUpRight />
        </div>
      </div>
      <h3 className="font-serif text-xl mb-1 text-stone-100 group-hover:text-white transition-colors">
        {titulo}
      </h3>
      <p className="text-stone-400 text-xs uppercase tracking-widest font-light">
        {categoria}
      </p>
    </div>
  );
}