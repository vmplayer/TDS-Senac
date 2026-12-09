export class Personagem {
    protected nome: string;
    protected hp: number;
    protected hpMax: number;
    protected atk: number;
    protected def: number;

    constructor(nome: string, hp: number, hpMax: number, atk: number, def: number) {
        this.nome = nome;
        this.hpMax = Math.max(1, hpMax);
        this.hp = Math.min(Math.max(0, hp), this.hpMax);
        this.atk = Math.max(0, atk);
        this.def = Math.max(0, def);
    }

    public getNome(): string {
        return this.nome;
    }

    public getStatus(): string {
        return `NOME: ${this.nome}\nVIDA: ${this.hp} / ${this.hpMax}\nATAQUE: ${this.atk}\nDEFESA: ${this.def}`.toUpperCase();
    }

    public getHp(): number {
        return this.hp;
    }

    public getMaxHp(): number {
        return this.hpMax;
    }

    protected setHp(valor: number): number {
        if (valor < 1) return this.hp;
        if (valor > (this.hpMax - this.hp)) {
            this.hp = this.hpMax;
            return this.hp;
        }
        this.hp += valor;
        return this.hp;
    }

    protected receberDano(valor: number): number {
        if (valor <= 0) {
            return this.hp;
        }

        this.hp = Math.max(0, this.hp - valor);
        return this.hp;
    }

    protected aplicarDanoEm(alvo: Personagem, valor: number): number {
        if (valor <= 0) {
            return alvo.hp;
        }
        return alvo.receberDano(valor);
    }

    public curar(valor: number, quem?: Personagem): number {
        if (valor <= 0) {
            throw new Error("O valor de cura deve ser maior que zero.");
        }

        const alvo = quem ?? this;
        alvo.hp = Math.min(alvo.hpMax, alvo.hp + valor);
        return alvo.hp;
    }

    protected estaVivo(): boolean {
        return this.hp > 0;
    }

    public atacar(inimigo: Personagem): number {
        const dano: number = this.atk - inimigo.def;

        if (dano > 0) {
            inimigo.receberDano(dano);
            return dano;
        }

        if (dano < 0) {
            const revide = Math.abs(dano);
            this.receberDano(revide);
            return revide;
        }

        return 0;
    }
}