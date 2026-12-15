import { useState } from "react"
import { Campo } from "../../components/Elementos"
import { ui } from "../../components/ui"
import { getApiErrorMessage } from "../../lib/api"
import { AuthLayout } from "./AuthLayout"
import { useRegister } from "./api"

const CAMPOS = [
  { id: "nome", label: "Nome Completo", type: "text", autoComplete: "name", placeholder: "Seu nome" },
  { id: "email", label: "E-mail", type: "email", autoComplete: "email", placeholder: "voce@email.com" },
  { id: "telefone", label: "Telefone / WhatsApp", type: "tel", autoComplete: "tel", placeholder: "(48) 99999-0000" },
  { id: "senha", label: "Senha", type: "password", autoComplete: "new-password", placeholder: "Mínimo de 6 caracteres" },
  { id: "confirmarSenha", label: "Confirmar Senha", type: "password", autoComplete: "new-password", placeholder: "••••••••" },
] as const

type Formulario = Record<(typeof CAMPOS)[number]["id"], string>

export function RegisterPage() {
  const [form, setForm] = useState<Formulario>({ nome: "", email: "", telefone: "", senha: "", confirmarSenha: "" })
  const [erroLocal, setErroLocal] = useState("")
  const { mutate: register, isPending, error } = useRegister()

  function cadastrar() {
    if (form.senha.length < 6) return setErroLocal("A senha deve ter pelo menos 6 caracteres.")
    if (form.senha !== form.confirmarSenha) return setErroLocal("As senhas não conferem.")
    setErroLocal("")
    register({ nome: form.nome, email: form.email, telefone: form.telefone, senha: form.senha })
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
      {CAMPOS.map(({ id, label, ...props }) => (
        <Campo key={id} id={id} label={label}>
          <input
            id={id}
            required
            {...props}
            value={form[id]}
            onChange={(e) => setForm({ ...form, [id]: e.target.value })}
            className={ui.input}
          />
        </Campo>
      ))}
    </AuthLayout>
  )
}
