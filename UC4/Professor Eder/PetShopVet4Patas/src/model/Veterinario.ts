export class Veterinario {
    constructor (public readonly id: number,
        public nome: string,
        public crmv: string,
        public especialidade: string,
        public telefoneEmergencia: string = 'Não informado'
    ) {}
}