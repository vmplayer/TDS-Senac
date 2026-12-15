import { Cliente } from './Cliente';
import { Animal } from './Animal';
import { Veterinario } from './Veterinario';
import { Servico } from './Servico';
import { Pagamento } from './Pagamento';

export class Atendimento {
    private finalizado = false;
    private cancelado = false;
    private pagamento: Pagamento | null = null;

    constructor(public readonly id: number, public readonly cliente: Cliente,
        public readonly animal: Animal, public readonly veterinario: Veterinario,
        public readonly servico: Servico, public readonly dataAtendimento: string,
        public observacoes: string) {}

    calcularValorTotal(): number { return this.servico.valor; }
    foiFinalizado(): boolean { return this.finalizado; }
    foiCancelado(): boolean { return this.cancelado; }
    obterPagamento(): Pagamento | null { return this.pagamento; }

    registrarPagamento(forma: string, valor: number, data: string): boolean {
        if (this.finalizado || this.cancelado || this.pagamento !== null) return false;
        // O atendimento cria e possui seu próprio objeto de pagamento.
        const pagamento = new Pagamento(forma, valor, data);
        if (!pagamento.confirmarPagamento(this.calcularValorTotal())) return false;
        this.pagamento = pagamento;
        return true;
    }

    finalizar(): boolean {
        if (this.finalizado || this.cancelado || !this.pagamento?.foiPago()) return false;
        this.finalizado = true;
        return true;
    }

    cancelar(): boolean {
        if (this.cancelado || this.finalizado) return false;
        this.cancelado = true;
        return true;
    }

    consultarSituacao(): string {
        if (this.cancelado) return 'Cancelado';
        if (this.finalizado) return 'Finalizado';
        return 'Em andamento';
    }

    calcularValorComDesconto(percentual: number): number {
        if (!Number.isFinite(percentual) || percentual < 0 || percentual > 100) {
            throw new Error('Percentual deve estar entre 0 e 100.');
        }
        return Math.round(this.calcularValorTotal() * (1 - percentual / 100) * 100) / 100;
    }

    alterarObservacoes(novaObservacao: string): void {
        this.observacoes = novaObservacao;
    }
}
