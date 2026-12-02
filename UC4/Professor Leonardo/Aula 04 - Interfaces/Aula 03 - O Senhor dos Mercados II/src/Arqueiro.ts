import { HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";
import { Personagem } from "./Personagem";

export class Arqueiro extends Personagem implements HabilidadeEspecial {
    precisao: number;

    constructor (nome: string, hp: number, atk: number, def: number, precisao: number) {
        super(nome, hp, atk, def);
        this.precisao = precisao;
        this.defHabilidade(2)
    }

    defHabilidade(habilidade: number): number {
        this.precisao += habilidade;
        return this.precisao;
    }
}
