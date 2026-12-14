export class Item {
    public readonly nome: string;
    public readonly valor: number;

    constructor(nome: string, valor: number) {
        if (nome.trim().length < 1) {
            throw new Error("O nome não pode ter menos que 1 letra.");
        }

        if (valor <= 0) {
            throw new Error("O valor deve ser maior que zero.");
        }

        this.nome = nome;
        this.valor = valor;
    }
}