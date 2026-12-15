import { Equipavel } from "./interfaces/Equipavel";
import { CtxHabilidade, HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";
import { Item } from "./Item";
import { Personagem } from "./Personagem";

export class Arqueiro extends Personagem implements HabilidadeEspecial, Equipavel {
    private flechas: number;

    constructor(nome: string, hp: number, hpMax: number, atk: number, def: number, flechas: number) {
        super(nome, hp, hpMax, atk, def);
        this.flechas = Math.max(0, flechas);
    }

    public getFlechas(): number {
        return this.flechas;
    }

    public usarHabilidade(ctx?: CtxHabilidade): number {
        if (!ctx?.alvo) {
            throw new Error("Falta o inimigo!");
        }

        const flechasUsadas = Math.max(1, Math.floor(ctx.valor ?? 1));

        if (this.flechas < flechasUsadas) {
            throw new Error(`Flechas insuficientes! Necessário: ${flechasUsadas}, disponível: ${this.flechas}.`);
        }

        this.flechas -= flechasUsadas;

        const danoExtra = Math.max(0, Math.floor((this.atk * flechasUsadas) / 10));
        const danoNormal = this.atacar(ctx.alvo);

        if (danoExtra > 0) {
            this.aplicarDanoEm(ctx.alvo, danoExtra);
        }

        return danoNormal + danoExtra;
    }

    public equipar(item: Item): number {
        if (item.valor <= 0) {
            throw new Error("A quantidade de flechas do item deve ser maior que zero.");
        }

        this.flechas += item.valor;
        return this.flechas;
    }
}