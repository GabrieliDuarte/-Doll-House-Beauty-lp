import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useAuth, CARGOS_LABEL, type Cargo } from "../../../auth";
import { ui } from "../../../../components/ui";
import { getApiErrorMessage } from "../../../../lib/api";
import { useAtualizarUsuario, useExcluirUsuario, useUsuarios } from "../../hooks/use-admin";
import type { Usuario } from "../../types/admin.types";
import { AtivoBadge } from "../AtivoBadge";
import { CabecalhoAba } from "../CabecalhoAba";
import { EstadoVazio } from "../../../../components/EstadoVazio";
import { MembroFormModal } from "./MembroFormModal";

const PERFIS: Cargo[] = ["cliente", "profissional", "recepcionista", "admin"];

function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function UsuariosTab() {
  const { session } = useAuth();
  const { data: usuarios, isLoading, isError } = useUsuarios();
  const atualizar = useAtualizarUsuario();
  const excluir = useExcluirUsuario();
  const [busca, setBusca] = useState("");
  const [filtroPerfil, setFiltroPerfil] = useState<Cargo | "">("");
  const [cadastrando, setCadastrando] = useState(false);
  const erroAcao = atualizar.error || excluir.error;

  const termo = normalizar(busca.trim());
  const filtrados = (usuarios ?? []).filter(
    (u) =>
      (!filtroPerfil || u.cargo === filtroPerfil) &&
      (!termo || normalizar(u.nome).includes(termo) || normalizar(u.email).includes(termo))
  );

  function mudarPerfil(u: Usuario, cargo: Cargo) {
    if (window.confirm(`Alterar o perfil de ${u.nome} para "${CARGOS_LABEL[cargo]}"?`)) {
      excluir.reset();
      atualizar.mutate({ id: u.id, dados: { cargo } });
    }
  }

  function confirmarExclusao(u: Usuario) {
    if (window.confirm(`Excluir ${u.nome}? Esta ação não pode ser desfeita.`)) {
      atualizar.reset();
      excluir.mutate(u.id);
    }
  }

  return (
    <section>
      <CabecalhoAba
        titulo="Usuários & Equipe"
        descricao="Clientes, profissionais, recepcionistas e administradores com acesso ao sistema."
        acao={
          <button onClick={() => setCadastrando(true)} className={ui.btnPrimario}>
            + Cadastrar Profissional
          </button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome ou e-mail"
            aria-label="Buscar por nome ou e-mail"
            className={`${ui.input} pl-11`}
          />
        </div>
        <select
          value={filtroPerfil}
          onChange={(e) => setFiltroPerfil(e.target.value as Cargo | "")}
          aria-label="Filtrar por perfil"
          className={`${ui.input} sm:w-56`}
        >
          <option value="">Todos os perfis</option>
          {PERFIS.map((p) => (
            <option key={p} value={p}>
              {CARGOS_LABEL[p]}
            </option>
          ))}
        </select>
      </div>

      {erroAcao && <p className={`${ui.erro} mb-4`}>{getApiErrorMessage(erroAcao, "Não foi possível concluir a ação.")}</p>}

      {isLoading ? (
        <EstadoVazio>Carregando usuários...</EstadoVazio>
      ) : isError ? (
        <EstadoVazio>Não foi possível carregar os usuários.</EstadoVazio>
      ) : filtrados.length === 0 ? (
        <EstadoVazio>Nenhum usuário encontrado com esses filtros.</EstadoVazio>
      ) : (
        <div className={`${ui.card} divide-y divide-stone-900`}>
          {filtrados.map((u) => {
            const souEu = u.id === session?.id;
            return (
              <div
                key={u.id}
                className={`p-5 flex flex-col md:flex-row md:items-center gap-4 ${u.ativo ? "" : "opacity-60"}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-stone-100 truncate">{u.nome}</span>
                    {souEu && <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500">você</span>}
                    <AtivoBadge ativo={u.ativo} />
                  </div>
                  <span className="text-xs text-stone-500 truncate block">{u.email}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={u.cargo}
                    disabled={souEu || atualizar.isPending}
                    onChange={(e) => mudarPerfil(u, e.target.value as Cargo)}
                    aria-label={`Perfil de ${u.nome}`}
                    className={ui.selectCompacto}
                  >
                    {PERFIS.map((p) => (
                      <option key={p} value={p}>
                        {CARGOS_LABEL[p]}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      excluir.reset();
                      atualizar.mutate({ id: u.id, dados: { ativo: !u.ativo } });
                    }}
                    disabled={souEu || atualizar.isPending}
                    className={ui.btnSecundario}
                  >
                    {u.ativo ? "Inativar" : "Ativar"}
                  </button>
                  <button
                    onClick={() => confirmarExclusao(u)}
                    disabled={souEu || excluir.isPending}
                    className={ui.btnPerigo}
                  >
                    Excluir
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {cadastrando && <MembroFormModal onFechar={() => setCadastrando(false)} />}
    </section>
  );
}
