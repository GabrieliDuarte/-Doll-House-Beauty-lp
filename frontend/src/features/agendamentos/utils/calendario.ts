export interface MesAno {
  ano: number;
  mes: number; // 0-11
}

// "AAAA-MM-DD" -> { ano, mes }
export function mesDaChave(chave: string): MesAno {
  const [ano, mes] = chave.split("-").map(Number);
  return { ano, mes: mes - 1 };
}
