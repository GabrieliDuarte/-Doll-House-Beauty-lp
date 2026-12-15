import { useState } from "react";
import { Campo } from "../../../components/Campo";
import { ui } from "../../../components/ui";
import { getApiErrorMessage } from "../../../lib/api";
import { AuthLayout } from "../components/AuthLayout";
import { useLogin } from "../hooks/use-login";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const { mutate: login, isPending, error } = useLogin();

  return (
    <AuthLayout
      titulo="Bem-vinda de volta"
      subtitulo="Acesse sua conta para agendar ou gerenciar o salão"
      onSubmit={() => login({ email, senha })}
      erro={error ? getApiErrorMessage(error, "E-mail ou senha inválidos.") : undefined}
      botao={isPending ? "Entrando..." : "Entrar"}
      enviando={isPending}
      rodape={{ texto: "Ainda não tem conta?", link: "/register", rotulo: "Criar conta de cliente" }}
    >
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
      <Campo id="senha" label="Senha">
        <input
          id="senha"
          type="password"
          required
          autoComplete="current-password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="••••••••"
          className={ui.input}
        />
      </Campo>
    </AuthLayout>
  );
}
