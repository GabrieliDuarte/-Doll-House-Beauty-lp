import { Link } from "react-router-dom";
import { ui } from "./ui";

interface BannerBoasVindasProps {
  tag: string;
  titulo: string;
  descricao: string;
}

// "Olá, ...!" + botão Novo Agendamento (área do cliente e painel da equipe)
export function BannerBoasVindas({ tag, titulo, descricao }: BannerBoasVindasProps) {
  return (
    <section className={`${ui.card} p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6`}>
      <div>
        <span className={ui.tag}>{tag}</span>
        <h1 className="font-serif text-4xl tracking-tight text-stone-100 mt-2">{titulo}</h1>
        <p className="text-sm text-stone-400 font-light mt-2">{descricao}</p>
      </div>
      <Link to="/agendar" className={`${ui.btnPrimario} px-6 py-3.5 text-center`}>
        Novo Agendamento
      </Link>
    </section>
  );
}
