import { Cliente } from "../model/Cliente";
import { Animal } from "../model/Animal";
import { Veterinario } from "../model/Veterinario";
import { Servico } from "../model/Servico";
import { Atendimento } from "../model/Atendimento";

export class AtendimentoController {
    private cliente: Cliente | null = null;
    private animal: Animal | null = null;
    private veterinario: Veterinario | null = null;
    private servico: Servico | null = null;
    private atendimento: Atendimento | null = null;

    public cadastrarCliente(
        id: number,
        nome: string,
        cpf: string,
        telefone: string,
        email: string
    ): Cliente {
        this.cliente = new Cliente(id, nome, cpf, telefone, email);

        this.animal = null;
        return this.cliente;
    }

    public cadastrarAnimal(
        id: number,
        nome: string,
        especie: string,
        raca: string,
        idade: number,
        peso: number
    ): Animal | null {
        if (!this.cliente || typeof Math.abs(idade) !== "number" || isNaN(idade) === true || typeof Math.abs(peso) !== "number") return null;

        this.animal = new Animal(id, nome, especie, raca, idade, peso, this.cliente);
        return this.animal;
    }

    public cadastrarVeterinario(
        id: number,
        nome: string,
        crmv: string,
        especialidade: string
    ): Veterinario {
        this.veterinario = new Veterinario(id, nome, crmv, especialidade);

        return this.veterinario;
    }
}
