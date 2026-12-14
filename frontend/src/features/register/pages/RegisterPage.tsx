import { useState } from "react";
import { Link } from "react-router-dom";
import type { FormEvent } from "react";
import { useRegister } from "../hooks/use-register";

export default function RegisterPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [cargo, setCargo] = useState("profissional");

  const { mutate: register, isPending, error } = useRegister();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    register({ nome, email, senha, cargo });
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 py-8 text-stone-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 border border-stone-700 flex items-center justify-center bg-stone-950">
          <span className="font-serif text-stone-200 text-sm tracking-widest">DH</span>
        </div>
        <div className="flex flex-col">
          <span className="font-serif text-stone-100 text-xs tracking-[0.25em] uppercase">Doll House</span>
          <span className="text-[8px] uppercase tracking-[0.4em] text-stone-400">Beauty • Jurerê</span>
        </div>
      </div>

      <div className="text-center mt-6 mb-10">
        <h1 className="font-serif text-3xl font-normal tracking-tight text-stone-100 mb-2">
          Registo de Equipe
        </h1>
        <p className="text-stone-400 text-sm font-light">Cadastre um novo colaborador no sistema</p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-6 bg-stone-950 border border-stone-900 p-8 rounded-xl shadow-2xl">
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="text-stone-300 text-xs uppercase tracking-wider font-medium">Nome Completo</label>
          <input
            id="nome"
            type="text"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome da especialista"
            className="bg-black border border-stone-800 rounded-lg px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-stone-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-stone-300 text-xs uppercase tracking-wider font-medium">E-mail</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="colaborador@dollhouse.com"
            className="bg-black border border-stone-800 rounded-lg px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-stone-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="senha" className="text-stone-300 text-xs uppercase tracking-wider font-medium">Senha</label>
          <input
            id="senha"
            type="password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="••••••••"
            className="bg-black border border-stone-800 rounded-lg px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-stone-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="cargo" className="text-stone-300 text-xs uppercase tracking-wider font-medium">Cargo</label>
          <select
            id="cargo"
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
            className="bg-black border border-stone-800 rounded-lg px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-stone-500 transition-colors"
          >
            <option value="profissional">Profissional / Especialista</option>
            <option value="recepcionista">Recepcionista</option>
            <option value="admin">Administrador / Gerência</option>
          </select>
        </div>

        {error && (
          <p className="text-amber-200/90 text-xs font-light">
            Erro ao efetuar o cadastro. Tente novamente.
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="bg-stone-100 hover:bg-white text-black font-medium text-xs uppercase tracking-[0.2em] rounded-lg py-3.5 transition-colors disabled:opacity-50 cursor-pointer mt-2"
        >
          {isPending ? "A cadastrar..." : "Concluir Cadastro"}
        </button>
      </form>

      <div className="flex items-center gap-2 mt-8 text-xs text-stone-400">
        <p>Já tem conta?</p>
        <Link to="/login" className="text-stone-200 underline font-medium hover:text-white transition-colors">
          Fazer Login
        </Link>
      </div>
    </div>
  );
}