import { Cliente } from '../model/Cliente';
import { Animal } from '../model/Animal';
import { Veterinario } from '../model/Veterinario';
import { Servico } from '../model/Servico';
import { Atendimento } from '../model/Atendimento';

export class AtendimentoController {
    private cliente: Cliente | null = null;
    private animal: Animal | null = null;
    private veterinario: Veterinario | null = null;
    private servico: Servico | null = null;
    private atendimento: Atendimento | null = null;

    cadastrarCliente(id: number, nome: string, cpf: string, telefone: string, email: string): Cliente {
        this.cliente = new Cliente(id, nome, cpf, telefone, email);
        // Um novo cliente exige um novo animal associado.
        this.animal = null;
        return this.cliente;
    }

    cadastrarAnimal(id: number, nome: string, especie: string, raca: string,
        idade: number, peso: number, sexo: string = 'Não informado'): Animal | null {
        if (!this.cliente || !Number.isFinite(idade) || idade < 0 ||
            !Number.isFinite(peso) || peso <= 0) return null;
        this.animal = new Animal(id, nome, especie, raca, idade, peso, this.cliente, sexo);
        return this.animal;
    }

    cadastrarVeterinario(id: number, nome: string, crmv: string, especialidade: string,
        telefoneEmergencia: string = 'Não informado'): Veterinario {
        this.veterinario = new Veterinario(id, nome, crmv, especialidade, telefoneEmergencia);
        return this.veterinario;
    }

    cadastrarServico(id: number, descricao: string, valor: number, duracaoMinutos: number): Servico | null {
        if (!descricao.trim() || !Number.isFinite(valor) || valor <= 0 ||
            !Number.isFinite(duracaoMinutos) || duracaoMinutos <= 0) return null;
        this.servico = new Servico(id, descricao, valor, duracaoMinutos);
        return this.servico;
    }

    realizarAtendimento(id: number, dataAtendimento: string, observacoes: string): Atendimento | null {
        if (!this.cliente || !this.animal || !this.veterinario || !this.servico ||
            this.animal.dono !== this.cliente || !dataAtendimento.trim()) return null;
        if (this.atendimento && !this.atendimento.foiFinalizado() && !this.atendimento.foiCancelado()) return null;
        this.atendimento = new Atendimento(id, this.cliente, this.animal, this.veterinario,
            this.servico, dataAtendimento, observacoes);
        return this.atendimento;
    }

    registrarPagamento(forma: string, valor: number, data: string): boolean {
        return this.atendimento?.registrarPagamento(forma, valor, data) ?? false;
    }
    finalizarAtendimento(): boolean { return this.atendimento?.finalizar() ?? false; }
    cancelarAtendimento(): boolean { return this.atendimento?.cancelar() ?? false; }
    alterarObservacoes(texto: string): boolean {
        if (!this.atendimento) return false;
        this.atendimento.alterarObservacoes(texto);
        return true;
    }
    obterCliente(): Cliente | null { return this.cliente; }
    obterAnimal(): Animal | null { return this.animal; }
    obterVeterinario(): Veterinario | null { return this.veterinario; }
    obterServico(): Servico | null { return this.servico; }
    obterAtendimento(): Atendimento | null { return this.atendimento; }
}
