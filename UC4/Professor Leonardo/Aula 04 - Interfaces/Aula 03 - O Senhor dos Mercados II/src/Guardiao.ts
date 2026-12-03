import { Inimigo } from "./Inimigo";
import { Curavel } from "./interfaces/Curavel";
import { HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";
import { Personagem } from "./Personagem";

export class Guardiao extends Personagem implements Curavel, HabilidadeEspecial {
    private cura: number;

    constructor (nome: string, hp: number, atk: number, def: number, cura: number) {
        super(nome, hp, atk, def);
        this.cura = cura;
        
        this.cura += 2;
    }

    defHabilidade(valor: number, inimigo?: Inimigo): number {
        this.curar(valor);

        return this.cura;
    }

    public curar(valor: number): void {
        if (this.verificar('cura')) {
            this.setHP(this.cura);
        }
    }
}
