export class Servico {
    constructor (public readonly id: number,
        public readonly descricao: string,
        public readonly valor: number,
        public readonly duracaoMinutos: number
    ) {}
}