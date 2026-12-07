import { FiArrowUpRight } from 'react-icons/fi';
import heroImg from '../../assets/hero.jpg'; 

export function Hero() {
  return (
    <section id="inicio" className="pt-40 pb-24 md:pt-52 md:pb-32 px-8 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-6 font-light">
          Creative Beauty & Lifestyle Studio &bull; Florianópolis
        </span>
        <h1 className="font-serif text-6xl sm:text-8xl md:text-9xl font-normal tracking-tight mb-8 text-stone-100 uppercase">
          DOLL HOUSE
        </h1>
        <p className="text-stone-400 font-light text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10">
          Criamos experiências estéticas de alto padrão que combinam técnica, sofisticação e clareza para elevar a sua identidade e bem-estar.
        </p>
      </div>

      <div className="relative w-full h-137.5 md:h-162.5 rounded-2xl overflow-hidden border border-stone-800 group cursor-pointer">
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
        
        <img 
          src={heroImg} 
          alt="Doll House Editorial Studio" 
          className="w-full h-full object-cover object-center grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />

        <div className="absolute bottom-8 left-8 right-8 z-20 flex justify-between items-end">
          <div>
            <span className="text-xs uppercase tracking-widest text-stone-300 block mb-1">Destaque do Mês</span>
            <h3 className="font-serif text-2xl md:text-3xl text-stone-100">Coleção Signature & Rituais Exclusivos</h3>
          </div>
          <span className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-widest text-stone-300 group-hover:text-white transition-colors">
            Ver Trabalhos <FiArrowUpRight className="text-lg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </section>
  );
}