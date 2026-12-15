import { clienteRepository } from "../repositories/cliente.repository"
import { AppError } from "../errors/app-error"
import { escolherCampos, exigirAlgumCampo } from "../utils/campos"
import { ICliente, ICriarClienteDTO } from "../types/cliente"

const CAMPOS: (keyof ICriarClienteDTO)[] = ["nome", "email", "telefone", "data_nascimento"]

class ClienteService {
    async getAll(): Promise<ICliente[]> {
        return clienteRepository.getAll()
    }

    async getById(id: string): Promise<ICliente> {
        const cliente = await clienteRepository.getById(id)
        if (!cliente) throw new AppError("Cliente não encontrado.", 404)
        return cliente
    }

    async create(body: unknown): Promise<ICliente> {
        const dados = escolherCampos<ICriarClienteDTO>(body, CAMPOS)
        if (!dados.nome || !dados.telefone) throw new AppError("Nome e telefone são obrigatórios.")
        return clienteRepository.create(dados as ICriarClienteDTO)
    }

    async update(id: string, body: unknown): Promise<ICliente> {
        const dados = escolherCampos<ICriarClienteDTO>(body, CAMPOS)
        exigirAlgumCampo(dados)
        const cliente = await clienteRepository.update(id, dados)
        if (!cliente) throw new AppError("Cliente não encontrado.", 404)
        return cliente
    }

    async delete(id: string): Promise<ICliente> {
        const cliente = await clienteRepository.delete(id)
        if (!cliente) throw new AppError("Cliente não encontrado.", 404)
        return cliente
    }
}

export const clienteService = new ClienteService()
