import { CardServico } from '../Cards';
import capilarImg from '../../assets/capilar.jpg';
import esteticaImg from '../../assets/estetica.jpg';
import noivaImg from '../../assets/noiva.jpg';

export function Portfolio() {
  const tratamentos = [
    { titulo: 'Terapia Capilar & Reconstrução', categoria: 'Alta Performance', imagem: capilarImg },
    { titulo: 'Estética Avançada Facial', categoria: 'Skincare & Glow', imagem: esteticaImg },
    { titulo: 'Dia de Noiva & Produção', categoria: 'Exclusivo & Privativo', imagem: noivaImg },
  ];

  return (
    <section id="portfolio" className="py-24 border-t border-stone-900 bg-black">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-stone-400 block mb-2">
              Selected Works
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal tracking-tight text-stone-100">
              Tratamentos Exclusivos
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tratamentos.map((item, index) => (
            <CardServico key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}