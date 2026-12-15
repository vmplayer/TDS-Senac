import { Cliente } from "./Cliente";
import { Animal } from "./Animal";
import { Veterinario } from "./Veterinario";
import { Servico } from "./Servico";

export class Atendimento {
    private finalizado: boolean = false;
    private cancelado: boolean = false;

    constructor (public readonly id: number,
        public readonly cliente: Cliente,
        public readonly animal: Animal,
        public readonly veterinario: Veterinario,
        public readonly servico: Servico,
        public readonly dataAtendimento: string,
        public observacoes: string
    ) {}

    public calcularValorTotal(): number {
        return this.servico.valor;
    }
    
    public foiFinalizado(): boolean {
        return this.finalizado;
    }

    public foiCancelado(): boolean {
        return this.cancelado;
    }

    public finalizar(): boolean {
        if (this.finalizado || !this.cancelado) {
            return false;
        }
        
        return this.finalizado = true;
    }

    public cancelar(): boolean {
        if (this.finalizado || !this.cancelado) {
            return false;
        }

        return this.cancelado = true;
    }

    public consultarSituacao(): string {
        if (this.cancelado) {
            return "Cancelado";
        } 
        
        if (this.finalizado) {
            return "Finalizado";
        }

        return "Em andamento";
    }
}
