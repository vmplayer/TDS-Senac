import { Item } from "../Item";
import { Personagem } from "../Personagem";

export interface Equipavel {
    equipar(item: Item, player: Personagem): Item;
}
