import { Cliente } from "./Cliente";

export class Animal {
    constructor (public readonly id: number,
        public nome: string, 
        public especie: string,
        public raca: string,
        public idade: number,
        public peso: number,
        public readonly dono: Cliente,
        public sexo: string = 'Não informado'
    ) {}
}
