export class Cliente {
    constructor (public readonly id: number,
        public nome: string,
        public cpf: string,
        public telefone: string,
        public email: string
    ) {}
}
