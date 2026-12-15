import { useState } from "react";
import { ModalForm } from "../../../../components/ModalForm";
import { Campo } from "../../../../components/Campo";
import { ui } from "../../../../components/ui";
import { useCadastrarMembro } from "../../hooks/use-admin";
import type { NovoMembroInput } from "../../types/admin.types";

// Cadastro exclusivo do admin: profissionais, recepcionistas e administradores
export function MembroFormModal({ onFechar }: { onFechar: () => void }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [cargo, setCargo] = useState<NovoMembroInput["cargo"]>("profissional");
  const { mutate: cadastrar, isPending, error } = useCadastrarMembro();

  function salvarForm() {
    cadastrar({ nome, email, telefone, senha, cargo }, { onSuccess: onFechar });
  }

  return (
    <ModalForm
      titulo="Cadastrar Profissional"
      onFechar={onFechar}
      onSubmit={salvarForm}
      isPending={isPending}
      error={error}
      mensagemErro="Não foi possível cadastrar."
      textoBotao="Cadastrar"
      textoPendente="Cadastrando..."
    >
      <Campo id="membro-nome" label="Nome completo">
        <input id="membro-nome" required value={nome} onChange={(e) => setNome(e.target.value)} className={ui.input} />
      </Campo>
      <Campo id="membro-email" label="E-mail de acesso">
        <input
          id="membro-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nome@dollhouse.com"
          className={ui.input}
        />
      </Campo>
      <div className="grid grid-cols-2 gap-4">
        <Campo id="membro-telefone" label="Telefone">
          <input
            id="membro-telefone"
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            className={ui.input}
          />
        </Campo>
        <Campo id="membro-cargo" label="Perfil">
          <select
            id="membro-cargo"
            value={cargo}
            onChange={(e) => setCargo(e.target.value as NovoMembroInput["cargo"])}
            className={ui.input}
          >
            <option value="profissional">Profissional</option>
            <option value="recepcionista">Recepcionista</option>
            <option value="admin">Administrador</option>
          </select>
        </Campo>
      </div>
      <Campo id="membro-senha" label="Senha inicial">
        <input
          id="membro-senha"
          type="password"
          required
          minLength={6}
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Mínimo de 6 caracteres"
          className={ui.input}
        />
      </Campo>
    </ModalForm>
  );
}
