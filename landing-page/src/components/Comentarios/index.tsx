import { CardComentario } from '../Cards/CardComentario';

export function Comentarios() {
  const listaComentarios = [
    {
      nome: 'Camila Albuquerque',
      servico: 'Terapia Capilar & Reconstrução',
      texto: 'O atendimento em Jurerê é simplesmente impecável. A terapia capilar transformou completamente a textura do meu cabelo. Luxo e cuidado em cada detalhe.',
      local: 'Jurerê Internacional, Florianópolis',
    },
    {
      nome: 'Beatriz Sampaio',
      servico: 'Estética Avançada Facial',
      texto: 'Ambiente sofisticado e profissionais extremamente qualificados. O resultado do procedimento facial superou todas as minhas expectativas.',
      local: 'Beira-Mar Norte, Florianópolis',
    },
    {
      nome: 'Mariana Dornelles',
      servico: 'Dia de Noiva & Produção',
      texto: 'Minha experiência no dia do casamento foi mágica. Me senti acolhida e deslumbrante do início ao fim. Recomendo de olhos fechados!',
      local: 'Jurerê Internacional, Florianópolis',
    },
  ];

  return (
    <section id="comentarios" className="py-24 border-t border-stone-900 bg-black">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-400 block mb-2 font-light">
            Depoimentos &bull; Client Experience
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal tracking-tight text-stone-100">
            O que dizem <span className="italic font-light text-stone-300">nossas clientes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {listaComentarios.map((item, index) => (
            <CardComentario 
              key={index}
              nome={item.nome}
              servico={item.servico}
              texto={item.texto}
              local={item.local}
            />
          ))}
        </div>
      </div>
    </section>
  );
}