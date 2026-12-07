export function Contact() {
  return (
    <section id="contato-banner" className="bg-black py-24 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-8">
        <div className="relative rounded-2xl overflow-hidden h-100 md:h-112.5 border border-stone-800 flex items-center justify-center text-center px-6">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600" 
            alt="Ambiente Doll House Beauty" 
            className="absolute inset-0 w-full h-full object-cover grayscale contrast-125"
          />
          
          <div className="relative z-20 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-stone-300 block mb-3 font-light">
              Experiência Exclusiva
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-stone-100 mb-6">
              Um novo padrão de <span className="italic font-light text-stone-300">beleza e bem-estar</span>
            </h2>
            <p className="text-stone-300 font-light text-sm sm:text-base leading-relaxed">
              Venha conhecer o nosso espaço em Jurerê Internacional e desfrute de momentos dedicados inteiramente ao seu autocuidado.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}