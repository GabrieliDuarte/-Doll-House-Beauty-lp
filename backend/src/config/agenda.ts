// Regras de funcionamento da agenda do salão
export const AGENDA = {
    primeiroHorario: "09:00", // primeiro início possível
    ultimoHorario: "19:00", // último início possível
    fechamento: "20:00", // o atendimento precisa terminar até aqui
    intervaloMinutos: 30, // grade de horários
    fusoHorario: "America/Sao_Paulo",
    offsetUtc: "-03:00", // Brasília (sem horário de verão)
} as const

const UM_DIA_MS = 24 * 60 * 60 * 1000

export function horaParaMinutos(hora: string): number {
    const [h, m] = hora.split(":").map(Number)
    return h * 60 + m
}

export function minutosParaHora(minutos: number): string {
    const h = String(Math.floor(minutos / 60)).padStart(2, "0")
    const m = String(minutos % 60).padStart(2, "0")
    return `${h}:${m}`
}

// Limites da agenda em minutos desde 00:00 (calculados uma vez)
export const MINUTOS = {
    primeiro: horaParaMinutos(AGENDA.primeiroHorario),
    ultimo: horaParaMinutos(AGENDA.ultimoHorario),
    fechamento: horaParaMinutos(AGENDA.fechamento),
} as const

// Grade de horários do dia: ["09:00", "09:30", ..., "19:00"]
export const GRADE_DE_HORARIOS: readonly string[] = Array.from(
    { length: (MINUTOS.ultimo - MINUTOS.primeiro) / AGENDA.intervaloMinutos + 1 },
    (_, i) => minutosParaHora(MINUTOS.primeiro + i * AGENDA.intervaloMinutos)
)

// "2026-12-15" + "14:30" -> Date (no fuso do salão)
export function montarDataHora(data: string, hora: string): Date {
    return new Date(`${data}T${hora}:00${AGENDA.offsetUtc}`)
}

// Do início do dia (00:00 no salão) até o início do dia seguinte
export function intervaloDoDia(data: string): { de: Date; ate: Date } {
    const de = montarDataHora(data, "00:00")
    return { de, ate: new Date(de.getTime() + UM_DIA_MS) }
}

const formatoSalao = new Intl.DateTimeFormat("en-CA", {
    timeZone: AGENDA.fusoHorario,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
})

// Date -> { data: "2026-12-15", minutos: 870 } no fuso do salão
export function partesNoFusoDoSalao(dataHora: Date): { data: string; minutos: number } {
    const partes = formatoSalao.formatToParts(dataHora)
    const valor = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? "00"

    return {
        data: `${valor("year")}-${valor("month")}-${valor("day")}`,
        minutos: Number(valor("hour")) * 60 + Number(valor("minute")),
    }
}
