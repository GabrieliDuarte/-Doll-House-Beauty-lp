import { useState } from "react"
import { FiSearch } from "react-icons/fi"
import { CabecalhoSecao, Campo, ListaComEstado, SeloAtivo } from "../../components/Elementos"
import { ModalForm } from "../../components/Modal"
import { ui } from "../../components/ui"
import { getApiErrorMessage } from "../../lib/api"
import { CARGOS_LABEL, useAuth, type Cargo } from "../auth/sessao"
import { useAtualizarUsuario, useCadastrarMembro, useExcluirUsuario, useUsuarios } from "./api"
import type { NovoMembroInput, Usuario } from "./tipos"

const PERFIS: Cargo[] = ["cliente", "profissional", "recepcionista", "admin"]

const normalizar = (texto: string) => texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()

function OpcoesPerfil() {
  return PERFIS.map((p) => (
    <option key={p} value={p}>
      {CARGOS_LABEL[p]}
    </option>
  ))
}

function MembroForm({ onFechar }: { onFechar: () => void }) {
  const [form, setForm] = useState<NovoMembroInput>({ nome: "", email: "", telefone: "", senha: "", cargo: "profissional" })
  const { mutate: cadastrar, isPending, error } = useCadastrarMembro()
  const mudar = (campo: keyof NovoMembroInput) => (e: { target: { value: string } }) =>
    setForm({ ...form, [campo]: e.target.value })

  return (
    <ModalForm
      titulo="Cadastrar Profissional"
      onFechar={onFechar}
      onSubmit={() => cadastrar(form, { onSuccess: onFechar })}
      isPending={isPending}
      error={error}
      mensagemErro="Não foi possível cadastrar."
      textoBotao="Cadastrar"
      textoPendente="Cadastrando..."
    >
      <Campo id="membro-nome" label="Nome completo">
        <input id="membro-nome" required value={form.nome} onChange={mudar("nome")} className={ui.input} />
      </Campo>
      <Campo id="membro-email" label="E-mail de acesso">
        <input
          id="membro-email"
          type="email"
          required
          value={form.email}
          onChange={mudar("email")}
          placeholder="nome@dollhouse.com"
          className={ui.input}
        />
      </Campo>
      <div className="grid grid-cols-2 gap-4">
        <Campo id="membro-telefone" label="Telefone">
          <input id="membro-telefone" type="tel" value={form.telefone} onChange={mudar("telefone")} className={ui.input} />
        </Campo>
        <Campo id="membro-cargo" label="Perfil">
          <select id="membro-cargo" value={form.cargo} onChange={mudar("cargo")} className={ui.input}>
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
          value={form.senha}
          onChange={mudar("senha")}
          placeholder="Mínimo de 6 caracteres"
          className={ui.input}
        />
      </Campo>
    </ModalForm>
  )
}

export function UsuariosTab() {
  const { session } = useAuth()
  const { data: usuarios, isLoading, isError } = useUsuarios()
  const atualizar = useAtualizarUsuario()
  const excluir = useExcluirUsuario()
  const [busca, setBusca] = useState("")
  const [filtroPerfil, setFiltroPerfil] = useState<Cargo | "">("")
  const [cadastrando, setCadastrando] = useState(false)
  const erroAcao = atualizar.error || excluir.error

  const termo = normalizar(busca.trim())
  const filtrados = usuarios?.filter(
    (u) =>
      (!filtroPerfil || u.cargo === filtroPerfil) &&
      (!termo || normalizar(u.nome).includes(termo) || normalizar(u.email).includes(termo))
  )

  function alterar(u: Usuario, dados: Partial<Usuario>) {
    excluir.reset()
    atualizar.mutate({ id: u.id, dados })
  }

  function mudarPerfil(u: Usuario, cargo: Cargo) {
    if (window.confirm(`Alterar o perfil de ${u.nome} para "${CARGOS_LABEL[cargo]}"?`)) alterar(u, { cargo })
  }

  function confirmarExclusao(u: Usuario) {
    if (!window.confirm(`Excluir ${u.nome}? Esta ação não pode ser desfeita.`)) return
    atualizar.reset()
    excluir.mutate(u.id)
  }

  return (
    <section>
      <CabecalhoSecao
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
          <OpcoesPerfil />
        </select>
      </div>

      {erroAcao && <p className={`${ui.erro} mb-4`}>{getApiErrorMessage(erroAcao, "Não foi possível concluir a ação.")}</p>}

      <ListaComEstado
        itens={filtrados}
        carregando={isLoading}
        falhou={isError}
        nome="os usuários"
        vazio="Nenhum usuário encontrado com esses filtros."
      >
        {(lista) => (
          <div className={`${ui.card} divide-y divide-stone-900`}>
            {lista.map((u) => {
              const souEu = u.id === session?.id
              return (
                <div key={u.id} className={`p-5 flex flex-col md:flex-row md:items-center gap-4 ${u.ativo ? "" : "opacity-60"}`}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-stone-100 truncate">{u.nome}</span>
                      {souEu && <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500">você</span>}
                      <SeloAtivo ativo={u.ativo} />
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
                      <OpcoesPerfil />
                    </select>
                    <button
                      onClick={() => alterar(u, { ativo: !u.ativo })}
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
              )
            })}
          </div>
        )}
      </ListaComEstado>

      {cadastrando && <MembroForm onFechar={() => setCadastrando(false)} />}
    </section>
  )
}
