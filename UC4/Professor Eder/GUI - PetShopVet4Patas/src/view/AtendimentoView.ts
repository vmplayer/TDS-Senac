import { Cliente } from '../model/Cliente';
import { Animal } from '../model/Animal';
import { Veterinario } from '../model/Veterinario';
import { Servico } from '../model/Servico';
import { Atendimento } from '../model/Atendimento';

export class AtendimentoView {
    private moeda(valor: number): string {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }
    private data(valor: string): string {
        if (/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
            return `${valor.slice(8, 10)}/${valor.slice(5, 7)}/${valor.slice(0, 4)}`;
        }
        return valor;
    }
    private linha(): void { console.log('============================================'); }
    exibirTitulo(): void {
        this.linha();
        console.log('🐾 PETSHOP E CLÍNICA VETERINÁRIA 4Patas 🐾');
        this.linha();
    }
    exibirCliente(c: Cliente): void {
        console.log(`👤 CLIENTE #${c.id}\nNome: ${c.nome}\nCPF: ${c.cpf}\nTelefone: ${c.telefone}\nEmail: ${c.email}`);
        this.linha();
    }
    exibirAnimal(a: Animal): void {
        console.log(`🐶 ANIMAL #${a.id}\nNome: ${a.nome}\nEspécie: ${a.especie}\nRaça: ${a.raca}\nIdade: ${a.idade} anos\nPeso: ${a.peso} kg\nSexo: ${a.sexo}\nDono: ${a.dono.nome}`);
        this.linha();
    }
    exibirVeterinario(v: Veterinario): void {
        console.log(`🩺 VETERINÁRIO #${v.id}\nNome: ${v.nome}\nCRMV: ${v.crmv}\nEspecialidade: ${v.especialidade}\nEmergência: ${v.telefoneEmergencia}`);
        this.linha();
    }
    exibirServico(s: Servico): void {
        console.log(`SERVIÇO #${s.id}\nDescrição: ${s.descricao}\nValor: ${this.moeda(s.valor)}\nDuração: ${s.duracaoMinutos} minutos`);
        this.linha();
    }
    exibirAtendimento(a: Atendimento): void {
        console.log(`📋 ATENDIMENTO #${a.id}\nAnimal: ${a.animal.nome}\nCliente: ${a.cliente.nome}\nVeterinário: ${a.veterinario.nome}\nServiço: ${a.servico.descricao}\nData: ${this.data(a.dataAtendimento)}\nObservações: ${a.observacoes}\nValor total: ${this.moeda(a.calcularValorTotal())}\nSituação: ${a.consultarSituacao()}`);
        const p = a.obterPagamento();
        if (p) console.log(`Pagamento: Confirmado\nForma: ${p.formaPagamento}\nValor pago: ${this.moeda(p.valorPago)}\nData do pagamento: ${this.data(p.dataPagamento)}`);
        else console.log('Pagamento: Pendente');
        this.linha();
    }
    exibirMensagem(mensagem: string): void { console.log(mensagem); }
    exibirDesconto(valor: number): void { console.log(`Simulação com desconto: ${this.moeda(valor)}`); }
}
