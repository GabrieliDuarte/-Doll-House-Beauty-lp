import { Navbar } from './layout/NavBar';
import { Hero } from './layout/Hero';
import { Comentarios } from './components/Comentarios';
import { Portfolio } from './components/Portfolio';
import { Processo } from './components/Processo';
import { Contact } from './layout/contact';
import { Footer } from './layout/Footer';

export function App() {
  return (
    <div className="bg-black min-h-screen text-stone-100 selection:bg-stone-800 selection:text-white">
      <Navbar />
      <Hero />
      <Comentarios />
      <Portfolio />
      <Processo />
      <Contact />
      <Footer />
    </div>
  );
}