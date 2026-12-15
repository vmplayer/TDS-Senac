import { Personagem } from "../Personagem";

export interface CtxHabilidade {
    valor?: number;
    alvo?: Personagem;
}

export interface HabilidadeEspecial {
    usarHabilidade(ctx?: CtxHabilidade): number;
}
