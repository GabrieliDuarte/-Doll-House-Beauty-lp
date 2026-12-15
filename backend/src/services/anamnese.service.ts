import { anamneseRepository } from "../repositories/anamnese.repository"
import { AppError } from "../errors/app-error"
import { escolherCampos, exigirAlgumCampo } from "../utils/campos"
import { CriarAnamnese, IAnamnese } from "../types/anamnese"

const CAMPOS: (keyof CriarAnamnese)[] = [
    "cliente_id",
    "profissional_id",
    "alergias",
    "historico_quimico",
    "condicao_couro_cabeludo",
    "observacoes",
]

class AnamneseService {
    async getAll(): Promise<IAnamnese[]> {
        return anamneseRepository.getAll()
    }

    async getByClienteId(cliente_id: string): Promise<IAnamnese[]> {
        return anamneseRepository.getByClienteId(cliente_id)
    }

    async create(body: unknown): Promise<IAnamnese> {
        const dados = escolherCampos<CriarAnamnese>(body, CAMPOS)
        if (!dados.cliente_id || !dados.profissional_id) {
            throw new AppError("cliente_id e profissional_id são obrigatórios.")
        }
        return anamneseRepository.create(dados as CriarAnamnese)
    }

    async update(id: string, body: unknown): Promise<IAnamnese> {
        const dados = escolherCampos<CriarAnamnese>(body, CAMPOS)
        exigirAlgumCampo(dados)
        const ficha = await anamneseRepository.update(id, dados)
        if (!ficha) throw new AppError("Ficha de anamnese não encontrada.", 404)
        return ficha
    }

    async delete(id: string): Promise<IAnamnese> {
        const ficha = await anamneseRepository.delete(id)
        if (!ficha) throw new AppError("Ficha de anamnese não encontrada.", 404)
        return ficha
    }
}

export const anamneseService = new AnamneseService()
