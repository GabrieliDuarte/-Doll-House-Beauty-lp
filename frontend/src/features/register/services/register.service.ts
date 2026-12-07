import type { RegisterData } from "../types/register.types";

export async function registerEmployee(data: RegisterData): Promise<void> {
  // Simula o tempo de resposta da API
  await new Promise((resolve) => setTimeout(resolve, 600));

  // Simula sucesso no cadastro
  console.log("Funcionário cadastrado com sucesso (Mock):", data);
  return;
}