export const AGENDA = {
    primeiroHorario: "09:00",
    ultimoHorario: "19:00",
    fechamento: "20:00",
    intervaloMinutos: 30,
    fusoHorario: "America/Sao_Paulo",
    offsetUtc: "-03:00",
} as const

const UM_DIA_MS = 24 * 60 * 60 * 1000

export function horaParaMinutos(hora: string): number {
    const [h, m] = hora.split(":").map(Number)
    return h * 60 + m
}

function minutosParaHora(minutos: number): string {
    const h = String(Math.floor(minutos / 60)).padStart(2, "0")
    const m = String(minutos % 60).padStart(2, "0")
    return `${h}:${m}`
}

export const MINUTOS = {
    primeiro: horaParaMinutos(AGENDA.primeiroHorario),
    ultimo: horaParaMinutos(AGENDA.ultimoHorario),
    fechamento: horaParaMinutos(AGENDA.fechamento),
} as const

export const GRADE_DE_HORARIOS: readonly string[] = Array.from(
    { length: (MINUTOS.ultimo - MINUTOS.primeiro) / AGENDA.intervaloMinutos + 1 },
    (_, i) => minutosParaHora(MINUTOS.primeiro + i * AGENDA.intervaloMinutos)
)

export function montarDataHora(data: string, hora: string): Date {
    return new Date(`${data}T${hora}:00${AGENDA.offsetUtc}`)
}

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

export function partesNoFusoDoSalao(dataHora: Date): { data: string; minutos: number } {
    const partes = formatoSalao.formatToParts(dataHora)
    const valor = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? "00"

    return {
        data: `${valor("year")}-${valor("month")}-${valor("day")}`,
        minutos: Number(valor("hour")) * 60 + Number(valor("minute")),
    }
}
