export class Produto {
    constructor(
        public readonly id: number,
        public readonly nome: string,
        public readonly preco: number,
        private estoque: number
    ) {
        if (!Number.isInteger(id) || id <= 0 || nome.trim() === "" ||
            !Number.isFinite(preco) || preco <= 0 ||
            !Number.isInteger(estoque) || estoque < 0) {
            throw new Error("Dados do produto inválidos.");
        }
    }

    obterEstoque(): number {
        return this.estoque;
    }

    calcularTotal(): number {
        return this.preco * this.estoque;
    }

    vender(quantidade: number): boolean {
        if (!Number.isInteger(quantidade) || quantidade <= 0 ||
            quantidade > this.estoque) {
            return false;
        }
        this.estoque -= quantidade;
        return true;
    }

    repor(quantidade: number): boolean {
        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            return false;
        }
        this.estoque += quantidade;
        return true;
    }
}