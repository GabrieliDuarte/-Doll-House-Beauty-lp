export function Processo() {
  return (
    <section id="processo" className="bg-[#f4f1eb] text-stone-900 py-32 rounded-t-[2.5rem]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-stone-500 block mb-3 font-medium">Nosso Processo</span>
            <h2 className="font-serif text-4xl md:text-5xl font-normal tracking-tight mb-8">
              Design, estratégia e precisão em cada detalhe.
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4 items-start border-t border-stone-300 pt-4">
                <span className="font-serif text-xl text-stone-400">01</span>
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-xs mb-1">Anamnese & Diagnóstico</h4>
                  <p className="text-stone-600 text-sm font-light">Compreendendo as suas necessidades e objetivos estéticos individuais.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start border-t border-stone-300 pt-4">
                <span className="font-serif text-xl text-stone-400">02</span>
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-xs mb-1">Execução Personalizada</h4>
                  <p className="text-stone-600 text-sm font-light">Técnicas refinadas aplicadas por profissionais especialistas.</p>
                </div>
              </div>
            </div>
          </div>
         <div className="relative w-full h-112.5 rounded-2xl overflow-hidden shadow-2xl">
  <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800" alt="Processo" className="w-full h-full object-cover" />
</div>
        </div>
      </div>
    </section>
  );
}