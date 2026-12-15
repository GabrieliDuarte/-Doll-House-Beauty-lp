import { useState } from "react";
import { useLocation } from "react-router-dom";
import { chaveHoje } from "../../../lib/format";
import { mesDaChave } from "../utils/calendario";

// Dia e mês do calendário. Depois de agendar, a tela abre no dia do novo atendimento.
export function useDiaSelecionado() {
  const location = useLocation();
  const diaInicial = (location.state as { dataSelecionada?: string } | null)?.dataSelecionada ?? chaveHoje();
  const [dia, setDia] = useState(diaInicial);
  const [mes, setMes] = useState(() => mesDaChave(diaInicial));
  return { dia, setDia, mes, setMes };
}
