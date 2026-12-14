import { Logo } from '../../components/Logo';
import { Botao } from '../../components/Buttons';

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-stone-900">
      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Logo />

          <nav className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.2em] text-stone-300 font-medium">
            <a href="#inicio" className="cursor-pointer hover:text-stone-100 transition-colors">Início</a>
            <a href="#comentarios" className="cursor-pointer hover:text-stone-100 transition-colors">Experiência</a>
            <a href="#portfolio" className="cursor-pointer hover:text-stone-100 transition-colors">Serviços</a>
            <a href="#processo" className="cursor-pointer hover:text-stone-100 transition-colors">Processo</a>
            <a href="#contato" className="cursor-pointer hover:text-stone-100 transition-colors">Contato</a>
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <Botao variante="secundario" href="http://localhost:5173/login">
            Administração
          </Botao>
        </div>
      </div>
    </header>
  );
}