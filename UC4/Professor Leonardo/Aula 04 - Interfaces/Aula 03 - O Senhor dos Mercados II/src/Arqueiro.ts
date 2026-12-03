import { Inimigo } from "./Inimigo";
import { HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";
import { Personagem } from "./Personagem";

export class Arqueiro extends Personagem implements HabilidadeEspecial {
    precisao: number;

    constructor (nome: string, hp: number, atk: number, def: number, precisao: number) {
        super(nome, hp, atk, def);
        this.precisao = precisao;

        this.precisao += 2;
    }

    defHabilidade(valor: number, inimigo: Inimigo): number {
        this.addATK(valor);
        this.atacar(inimigo as unknown as Personagem);
        this.rmATK(valor);
        
        return this.getATK();
    }
}
