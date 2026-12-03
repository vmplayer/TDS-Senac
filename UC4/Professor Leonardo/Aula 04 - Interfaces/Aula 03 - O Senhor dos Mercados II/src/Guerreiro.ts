import { Inimigo } from "./Inimigo";
import { Personagem } from "./Personagem";

export class Guerreiro extends Personagem {
    constructor (nome: string, hp: number, atk: number, def: number) {
        atk += 2 // Propriedade exclusiva da classe Guerreiro: Força Extra
        super(nome, hp, atk, def);
    }

    defHabilidade(valor: number, inimigo?: Inimigo): number {
        this.addATK(valor);
        this.atacar(inimigo as unknown as Personagem);
        this.rmATK(valor);

        return this.getATK();
    }
}
