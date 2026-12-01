export class Pagamento {
    private pago = false;
    constructor(public readonly formaPagamento: string,
        public readonly valorPago: number, public readonly dataPagamento: string) {}

    confirmarPagamento(valorAtendimento: number): boolean {
        if (this.pago || !this.formaPagamento.trim() || !this.dataPagamento.trim() ||
            !Number.isFinite(this.valorPago) || !Number.isFinite(valorAtendimento) ||
            valorAtendimento <= 0 || this.valorPago < valorAtendimento) return false;
        this.pago = true;
        return true;
    }

    foiPago(): boolean { return this.pago; }
}
