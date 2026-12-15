import { useState } from "react";
import { Campo } from "../../../components/Campo";
import { ui } from "../../../components/ui";
import { getApiErrorMessage } from "../../../lib/api";
import { AuthLayout } from "../components/AuthLayout";
import { useRegister } from "../hooks/use-register";

// Cadastro público — cria sempre uma conta de CLIENTE.
// Profissionais e recepcionistas são cadastrados pelo admin no painel.
export default function RegisterPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erroLocal, setErroLocal] = useState("");
  const { mutate: register, isPending, error } = useRegister();

  function cadastrar() {
    // O back-end também valida o tamanho da senha
    if (senha.length < 6) return setErroLocal("A senha deve ter pelo menos 6 caracteres.");
    if (senha !== confirmarSenha) return setErroLocal("As senhas não conferem.");
    setErroLocal("");
    register({ nome, email, telefone, senha });
  }

  return (
    <AuthLayout
      titulo="Crie sua conta"
      subtitulo="Agende e acompanhe seus atendimentos na Doll House"
      onSubmit={cadastrar}
      erro={erroLocal || (error ? getApiErrorMessage(error, "Erro ao criar sua conta. Tente novamente.") : undefined)}
      botao={isPending ? "Criando conta..." : "Criar Conta"}
      enviando={isPending}
      rodape={{ texto: "Já tem conta?", link: "/login", rotulo: "Fazer Login" }}
    >
      <Campo id="nome" label="Nome Completo">
        <input
          id="nome"
          required
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Seu nome"
          className={ui.input}
        />
      </Campo>
      <Campo id="email" label="E-mail">
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="voce@email.com"
          className={ui.input}
        />
      </Campo>
      <Campo id="telefone" label="Telefone / WhatsApp">
        <input
          id="telefone"
          type="tel"
          required
          autoComplete="tel"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          placeholder="(48) 99999-0000"
          className={ui.input}
        />
      </Campo>
      <Campo id="senha" label="Senha">
        <input
          id="senha"
          type="password"
          required
          autoComplete="new-password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Mínimo de 6 caracteres"
          className={ui.input}
        />
      </Campo>
      <Campo id="confirmarSenha" label="Confirmar Senha">
        <input
          id="confirmarSenha"
          type="password"
          required
          autoComplete="new-password"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
          placeholder="••••••••"
          className={ui.input}
        />
      </Campo>
    </AuthLayout>
  );
}
