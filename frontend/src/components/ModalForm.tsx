import type { FormEvent, ReactNode } from "react";
import { getApiErrorMessage } from "../lib/api";
import { Modal } from "./Modal";
import { ui } from "./ui";

interface ModalFormProps {
  titulo: string;
  onFechar: () => void;
  onSubmit: () => void;
  isPending: boolean;
  error: unknown;
  mensagemErro: string; // usada quando o back-end não envia uma mensagem
  textoBotao?: string;
  textoPendente?: string;
  children: ReactNode; // os campos do formulário
}

// Modal com formulário, mensagem de erro e rodapé Cancelar / Salvar
export function ModalForm({
  titulo,
  onFechar,
  onSubmit,
  isPending,
  error,
  mensagemErro,
  textoBotao = "Salvar",
  textoPendente = "Salvando...",
  children,
}: ModalFormProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <Modal titulo={titulo} onFechar={onFechar}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {children}

        {!!error && <p className={ui.erro}>{getApiErrorMessage(error, mensagemErro)}</p>}

        <div className="flex justify-end gap-3 mt-2">
          <button type="button" onClick={onFechar} className={ui.btnSecundario}>
            Cancelar
          </button>
          <button type="submit" disabled={isPending} className={ui.btnPrimario}>
            {isPending ? textoPendente : textoBotao}
          </button>
        </div>
      </form>
    </Modal>
  );
}
