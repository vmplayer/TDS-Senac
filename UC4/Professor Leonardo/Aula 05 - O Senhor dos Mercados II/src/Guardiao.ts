import { Curavel } from "./interfaces/Curavel";
import { Equipavel } from "./interfaces/Equipavel";
import { CtxHabilidade, HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";
import { Item } from "./Item";
import { Personagem } from "./Personagem";

export class Guardiao extends Personagem implements HabilidadeEspecial, Curavel, Equipavel {
    private cura: number;

    constructor(nome: string, hp: number, hpMax: number, atk: number, def: number, cura: number) {
        super(nome, hp, hpMax, atk, def);
        this.cura = Math.max(0, cura);
    }

    public cure(valor: number): number {
        return this.curar(valor);
    }

    public usarHabilidade(ctx?: CtxHabilidade): number {
        const valorCura = ctx?.valor ?? this.cura;
        return this.curar(valorCura, ctx?.alvo);
    }

    public equipar(item: Item): number {
        if (!item) {
            throw new Error("Sem itens disponíveis.");
        }

        if (item.valor <= 0) {
            throw new Error("O valor do item deve ser maior que zero.");
        }

        this.cura += item.valor;
        return this.cura;
    }
}