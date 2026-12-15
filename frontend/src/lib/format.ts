// Formatação e datas — sempre no fuso do salão (Florianópolis / Brasília).
// Os Intl.*Format são criados uma vez só: são caros e chamados dentro de listas.
const FUSO_SALAO = "America/Sao_Paulo";
const OFFSET_SALAO = "-03:00";

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const formatoChave = new Intl.DateTimeFormat("en-CA", { timeZone: FUSO_SALAO });
const formatoHora = new Intl.DateTimeFormat("pt-BR", { timeZone: FUSO_SALAO, hour: "2-digit", minute: "2-digit" });
const formatoDiaMes = new Intl.DateTimeFormat("pt-BR", { timeZone: FUSO_SALAO, day: "2-digit", month: "2-digit" });
const formatoDataLonga = new Intl.DateTimeFormat("pt-BR", {
  timeZone: FUSO_SALAO,
  weekday: "long",
  day: "numeric",
  month: "long",
});

export function formatarMoeda(valor: number): string {
  return moeda.format(valor);
}

export function formatarDuracao(minutos: number): string {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, "0")}`;
}

// 1 cliente / 2 clientes
export function qtd(n: number, singular: string, plural: string): string {
  return `${n} ${n === 1 ? singular : plural}`;
}

export function primeiroNome(nome: string | undefined, padrao = ""): string {
  return nome?.trim().split(/\s+/)[0] || padrao;
}

// "AAAA-MM-DD" de um instante, no fuso do salão
export function chaveData(data: Date | string): string {
  return formatoChave.format(new Date(data));
}

export function chaveHoje(): string {
  return chaveData(new Date());
}

// "AAAA-MM-DD" a partir de ano/mês(0-11)/dia do calendário
export function montarChave(ano: number, mes: number, dia: number): string {
  return `${ano}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

// Data + hora escolhidas na tela -> ISO com o fuso do salão
export function montarDataHora(chave: string, hora: string): string {
  return `${chave}T${hora}:00${OFFSET_SALAO}`;
}

export function formatarHora(data: Date | string): string {
  return formatoHora.format(new Date(data));
}

// "AAAA-MM-DD" -> "quarta-feira, 16 de dezembro"
export function formatarDataLonga(chave: string): string {
  return formatoDataLonga.format(new Date(`${chave}T12:00:00${OFFSET_SALAO}`));
}

// Instante -> "16/12 às 10:00"
export function formatarDataHoraCurta(data: Date | string): string {
  const d = new Date(data);
  return `${formatoDiaMes.format(d)} às ${formatoHora.format(d)}`;
}
