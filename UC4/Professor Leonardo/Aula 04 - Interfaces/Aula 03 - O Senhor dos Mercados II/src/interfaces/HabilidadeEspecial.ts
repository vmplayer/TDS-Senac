import { Inimigo } from "../Inimigo";

export interface HabilidadeEspecial {
    defHabilidade(valor: number, inimigo?: Inimigo): number;
}
