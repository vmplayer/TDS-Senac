import { Equipavel } from "./interfaces/Equipavel";
import { Personagem } from "./Personagem";

export class Item implements Equipavel {
    private nome: string;
    private atk: number;
    private def: number; 
    private player: Personagem;
    
    constructor (nome: string, atk: number, def: number, player: Personagem) {
        this.nome = nome;
        this.atk = atk;
        this.def = def;
        this.player = player;
    }
    
    equipar(item: Item, player: Personagem): any {
        if (this.atk > 0) {
            player.addATK(this.atk);
        } else if (this.def > 0) {
            player.addDEF(this.def);
        }
    }
}