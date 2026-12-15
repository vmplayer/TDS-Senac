import { Cliente } from '../model/Cliente';
import { Animal } from '../model/Animal';
import { Veterinario } from '../model/Veterinario';
import { Servico } from '../model/Servico';
import { Atendimento } from '../model/Atendimento';

export class AtendimentoView {
    exibirLinha(): void {
        console.log("------------------------------------\n")
    }

    exibirTitulo(): void {
        console.log("============================================");
        console.log("🐾 PETSHOP E CLÍNICA VETERINÁRIA 4Patas 🐾");
        console.log("============================================\n");
    }

    exibirCliente(cliente: Cliente): void {
        console.log("👤 CLIENTE");
        console.log(`Nome: ${cliente.nome}`);
        console.log(`CPF: ${cliente.cpf}`);
        console.log(`Telefone: ${cliente.telefone}`);
        console.log(`Email: ${cliente.email}`);
        this.exibirLinha();
    }

    exibirAnimal(animal: Animal): void {
        console.log("🐶 ANIMAL");
        console.log(`Nome: ${animal.nome}`);
        console.log(`Espécie: ${animal.especie}`);
        console.log(`Raça: ${animal.raca}`);
        console.log(`Idade: ${animal.idade}`);
        console.log(`Peso: ${animal.peso} kg`);
        console.log(`Dono: ${animal.dono.nome}`);
        this.exibirLinha();
    }

    exibirVeterinario(veterinario: Veterinario): void {
        console.log("👩‍⚕️ VETERINÁRIO");
        console.log(`Nome: ${veterinario.nome}`);
        console.log(`CRMV: ${veterinario.crmv}`);
        console.log(`Especialidade: ${veterinario.especialidade}`);
        this.exibirLinha();
    }

    exibirServico(servico: Servico): void {
        console.log("🩺 SERVIÇO");
        console.log(`Nome: ${servico.descricao}`);
        console.log(`Valor: R$ ${servico.valor}`);
        console.log(`Duração: ${servico.duracaoMinutos} minutos.`);
        this.exibirLinha();
    }

    exibirAtendimento(atendimento: Atendimento): void {
        console.log("📋 ATENDIMENTO");
        console.log(`Animal: ${atendimento.animal}`);
        console.log(`Cliente: ${atendimento.cliente}`);
        console.log(`Veterinário: ${atendimento.veterinario}`);
        console.log(`Serviço: ${atendimento.servico}`);
        console.log(`Data: ${atendimento.dataAtendimento}`);
        console.log(`Observações: ${atendimento.observacoes}`);
        console.log(`Valor total: ${atendimento.calcularValorTotal()}`);
        console.log(`Situação: ${atendimento.consultarSituacao()}`);
        this.exibirLinha();
    }
}