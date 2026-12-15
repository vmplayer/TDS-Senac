import { Equipavel } from "./interfaces/Equipavel";
import { CtxHabilidade, HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";
import { Item } from "./Item";
import { Personagem } from "./Personagem";

export class Guerreiro extends Personagem implements HabilidadeEspecial, Equipavel {
    private atkEx: number;

    constructor(nome: string, hp: number, hpMax: number, atk: number, def: number, atkEx: number = 0) {
        super(nome, hp, hpMax, atk, def);
        this.atkEx = Math.max(0, atkEx);
    }

    public equipar(item: Item): number {
        this.atkEx += item.valor;
        return this.atkEx;
    }

    public usarHabilidade(ctx?: CtxHabilidade): number {
        if (!ctx?.alvo) {
            throw new Error("Falta o inimigo!");
        }

        const danoBase = this.atacar(ctx.alvo);
        const bonus = ctx.valor ?? this.atkEx;

        if (bonus > 0) {
            this.aplicarDanoEm(ctx.alvo, bonus);
        }

        return danoBase + Math.max(0, bonus);
    }
}