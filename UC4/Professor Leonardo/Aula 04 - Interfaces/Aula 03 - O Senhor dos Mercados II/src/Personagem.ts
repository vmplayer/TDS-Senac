import { Inimigo } from "./Inimigo";

export class Personagem {
    defHabilidade() {
        throw new Error('Method not implemented.');
    }
    private nome: string;
    private hp: number;
    private maxHP: number = 100;
    private atk: number;
    private def: number;

    verificado = false;

    constructor (nome: string, hp: number, atk: number, def: number) {
        this.nome = nome;
        this.hp = hp;
        this.atk = atk;
        this.def = def;
        

        this.verificar('vidaInicial');
    }

    protected verificar(tipo: string): boolean {
        switch (tipo) {
            case 'dano': // Usar quando o jogador receber dano.
                if (this.hp <= 0) {
                    this.hp = 0;
                    return false;
                } else {
                    return true;
                }
                
            case 'cura': // Verificação para quando o jogador for curado.
                if (this.hp > this.maxHP) {
                    this.hp = this.maxHP;
                }
                return true;

            case 'vida': // Verificação de vida.
                if (this.hp < 0) {
                    this.hp = 0;
                    return false;
                }

            case 'vidaInicial': // Quando a vida inicial do jogador for definida.
                if (this.hp > this.maxHP) {
                    this.hp = this.maxHP;
                }
                if (this.hp < 0) {
                    this.hp = 0;
                }
                return true;

            default:
                return false;
        }
    }

    public exibirStatus(): string {
        return `\n=== STATUS DO PERSONAGEM ===\n\nNOME: ${this.nome.toUpperCase()}\n  HP: ${this.hp}/${this.maxHP}\n ATK: ${this.atk}\n DEF: ${this.def}`;
    }

    public getNome(): string {
        return this.nome;
    }

    public getHP(): number {
        return this.hp;
    }

    protected setHP(valor: number): number {
        this.hp += valor;
        this.verificar('cura');
        return this.hp;
    }

    public getMaxHP(): number {
        return this.maxHP;
    }

    public getATK(): number {
        return this.atk;
    }

    public addATK(newValue: number): number {
        this.atk += newValue;
        return this.atk;
    }

    public rmATK(newValue: number): number {
        this.atk -= newValue;
        return this.atk;
    }

    public getDEF(): number {
        return this.def;
    }

    public addDEF(newValue: number): number {
        this.def += newValue;
        return this.def;
    }

    receberDano(valor: number) {
        this.hp -= valor;

        this.verificar('vida')
    }

    public causarDano(valor: number, inimigo: Inimigo): void {
        if (!this.verificar('vida')) {
            console.log("O personagem está morto e não pode atacar.");
            return;
        }

        if (valor <= 0) {
            console.log("O seu ataque falhou.");
            return;
        }

        inimigo.getDamage(valor);
    }

    public curar(valor: number): void {
        this.hp += valor;
        this.verificar('cura');
    }

    public atacar(inimigo: Personagem): void {
        if (this.verificar('vida') === true) {
            if (inimigo.verificar('vida') === true) {
                if (this.atk > inimigo.def) {
                    let dano = this.atk - inimigo.def;
                    inimigo.getDamage(dano);
                    console.log(`Sucesso! O ataque causou ${dano} de dano!`);
                } else {
                    console.log("O seu ataque falhou.");
                }
            } else {
                console.log("Você não pode atacar um inimigo que já está derrotado.");
            }
        } else {
            console.log("Você não pode atacar se já está morto.");
        }
    }

    public getDamage(valor: number): void {
        this.hp -= valor;
        this.verificar('dano');
    }

    defHabilidade(valor: number, inimigo: Inimigo): number {
        this.addATK(valor);
        this.atacar(inimigo as unknown as Personagem);
        this.rmATK(valor);

        return this.getATK();
    }
}
