import { Personagem } from "./Personagem";

export class Inimigo {
    private nome: string;
    private hp: number;
    private maxHP: number = 100;
    private atk: number;
    private def: number;
    private damage: number = 0;

    constructor (nome: string, hp: number, atk: number, def: number) {
        this.nome = nome;
        this.hp = hp;
        this.maxHP = hp;
        this.atk = atk;
        this.def = def;
    }

    verificarVida(): boolean {
        if (this.hp <= 0) {
            return false;
        } else {
            return true;
        }
    }

    public atacar(player: Personagem): number | string {
        if (!this.verificarVida()) {
            return "O ataque não pode ser feito. O inimigo já está morto.";
        } else {
            this.damage = this.atk - player.getDEF();
            if (this.damage <= 0) {
                return "O inimigo não foi capaz de atacar o jogador."
            } else {
                player.getDamage(this.damage);
                return this.damage;
            }
        }
    }

    public getDamage(valor: number): void {
        if (valor > 0) {
            this.hp = Math.max(0, this.hp - valor);
        }
    }

    public getDEF(): number {
        return this.def;
    }

    public getHP(): number {
        return this.hp;
    }

    public getMaxHP(): number {
        return this.maxHP;
    }

    public getNome(): string {
        return this.nome;
    }
}