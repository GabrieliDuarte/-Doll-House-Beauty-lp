import { useState } from "react"
import { useLocation } from "react-router-dom"
import { chaveData, chaveHoje } from "../../lib/format"
import type { Agendamento, MesAno } from "./tipos"

export const emAberto = (a: Agendamento) => a.status === "pendente" || a.status === "confirmado"

export function agruparPorDia(agendamentos: Agendamento[]) {
  const porDia = new Map<string, Agendamento[]>()
  const diasMarcados = new Set<string>()

  for (const a of agendamentos) {
    const chave = chaveData(a.data_hora)
    porDia.set(chave, [...(porDia.get(chave) ?? []), a])
    if (a.status !== "cancelado") diasMarcados.add(chave)
  }

  return { porDia, diasMarcados }
}

export function proximosAgendamentos(agendamentos: Agendamento[], agora = Date.now()): Agendamento[] {
  return agendamentos
    .filter((a) => emAberto(a) && new Date(a.data_hora).getTime() > agora)
    .sort((a, b) => new Date(a.data_hora).getTime() - new Date(b.data_hora).getTime())
}

export function mesDaChave(chave: string): MesAno {
  const [ano, mes] = chave.split("-").map(Number)
  return { ano, mes: mes - 1 }
}

export function useDiaSelecionado() {
  const location = useLocation()
  const diaInicial = (location.state as { dataSelecionada?: string } | null)?.dataSelecionada ?? chaveHoje()
  const [dia, setDia] = useState(diaInicial)
  const [mes, setMes] = useState(() => mesDaChave(diaInicial))
  return { dia, setDia, mes, setMes }
}
