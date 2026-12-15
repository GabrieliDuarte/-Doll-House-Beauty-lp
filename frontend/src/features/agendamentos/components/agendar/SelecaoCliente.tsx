import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useClientes } from "../../hooks/use-catalogo";
import { EstadoVazio } from "../../../../components/EstadoVazio";
import { ui } from "../../../../components/ui";

interface SelecaoClienteProps {
  selecionada: string | null;
  onSelecionar: (id: string) => void;
}

// Equipe agendando em nome de uma cliente cadastrada
export function SelecaoCliente({ selecionada, onSelecionar }: SelecaoClienteProps) {
  const { data: clientes, isLoading, isError } = useClientes();
  const [busca, setBusca] = useState("");

  if (isLoading) return <EstadoVazio compacto>Carregando clientes...</EstadoVazio>;
  if (isError) return <EstadoVazio compacto>Não foi possível carregar as clientes.</EstadoVazio>;
  if (!clientes?.length) {
    return <EstadoVazio compacto>Nenhuma cliente cadastrada. Peça para a cliente criar a conta em /register.</EstadoVazio>;
  }

  const termo = busca.trim().toLowerCase();
  const filtradas = clientes.filter(
    (c) =>
      !termo ||
      c.nome.toLowerCase().includes(termo) ||
      c.email?.toLowerCase().includes(termo) ||
      c.telefone.includes(termo)
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome, e-mail ou telefone"
          aria-label="Buscar cliente"
          className={`${ui.input} pl-11`}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-72 overflow-y-auto pr-1">
        {filtradas.map((c) => {
          const ativa = c.id === selecionada;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelecionar(c.id)}
              aria-pressed={ativa}
              className={`${ui.opcao(ativa)} p-4`}
            >
              <span className="block text-sm text-stone-100">{c.nome}</span>
              <span className="block text-xs text-stone-500 truncate">{c.email || c.telefone}</span>
            </button>
          );
        })}
        {filtradas.length === 0 && <p className="text-sm text-stone-500">Nenhuma cliente encontrada.</p>}
      </div>
    </div>
  );
}
