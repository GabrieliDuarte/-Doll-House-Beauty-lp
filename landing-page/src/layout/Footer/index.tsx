import { FiMapPin, FiPhone, FiInstagram, FiMail, FiClock } from 'react-icons/fi';

export function Footer() {
  return (
    <footer id="contato" className="bg-black border-t border-stone-900 py-24 text-stone-400 text-sm">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
      
        <div className="md:col-span-1">
          <span className="font-serif text-lg tracking-[0.25em] font-medium text-stone-100 block mb-4">
            DOLL HOUSE
          </span>
          <p className="font-light text-stone-400 text-xs leading-relaxed mb-6">
            Excelência, sofisticação e cuidado em cada detalhe para transformar o seu dia e elevar a sua essência.
          </p>
          <div className="flex items-center gap-4 text-stone-200">
            <a href="#instagram" aria-label="Instagram" className="w-10 h-10 rounded-full border border-stone-800 flex items-center justify-center hover:border-stone-500 transition-colors cursor-pointer">
              <FiInstagram className="text-base" />
            </a>
            <a href="#email" aria-label="E-mail" className="w-10 h-10 rounded-full border border-stone-800 flex items-center justify-center hover:border-stone-500 transition-colors cursor-pointer">
              <FiMail className="text-base" />
            </a>
            <a href="#telefone" aria-label="Telefone" className="w-10 h-10 rounded-full border border-stone-800 flex items-center justify-center hover:border-stone-500 transition-colors cursor-pointer">
              <FiPhone className="text-base" />
            </a>
          </div>
        </div>

       
        <div>
          <h4 className="font-semibold text-stone-200 mb-4 uppercase tracking-widest text-xs">Canais de Atendimento</h4>
          <ul className="space-y-3 font-light text-xs text-stone-400">
            <li className="flex items-center gap-2">
              <FiPhone className="text-stone-500 shrink-0" /> (48) 99876-5432
            </li>
            <li className="flex items-center gap-2">
              <FiPhone className="text-stone-500 shrink-0" /> (48) 3282-4090
            </li>
            <li className="flex items-center gap-2">
              <FiMail className="text-stone-500 shrink-0" /> contato@dollhousebeauty.com.br
            </li>
          </ul>
        </div>

     
        <div>
          <h4 className="font-semibold text-stone-200 mb-4 uppercase tracking-widest text-xs">Horário de Funcionamento</h4>
          <ul className="space-y-3 font-light text-xs text-stone-400">
            <li className="flex items-start gap-2">
              <FiClock className="text-stone-500 shrink-0 mt-0.5" /> 
              <div>
                <span className="block text-stone-200 font-normal">Terça a Sábado</span>
                <span>09:00h às 20:00h</span>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="block text-stone-500 font-normal mt-0.5">Domingos e Segundas: Fechado</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-stone-200 mb-4 uppercase tracking-widest text-xs">Localização</h4>
          <p className="font-light text-xs flex items-start gap-2 mb-2 leading-relaxed text-stone-400">
            <FiMapPin className="text-stone-500 shrink-0 mt-0.5" /> 
            <span>Av. dos Búzios, 1800 - Sala 304<br />Jurerê Internacional, Florianópolis - SC</span>
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-8 pt-8 border-t border-stone-900/80 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-600 font-light">
        <p>&copy; {new Date().getFullYear()} Doll House Beauty. Todos os direitos reservados.</p>
        <p className="mt-2 sm:mt-0 font-serif tracking-widest uppercase">Florianópolis &bull; SC</p>
      </div>
    </footer>
  );
}