import { Arqueiro } from "./Arqueiro";
import { Guardiao } from "./Guardiao";
import { Guerreiro } from "./Guerreiro";
import { HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";
import { Item } from "./Item";
import { Personagem } from "./Personagem";

import * as rls from "readline-sync";

// Verificação se o usarHabilidade está presente
function temHabilidadeEspecial(personagem: Personagem): personagem is Personagem & HabilidadeEspecial {
    return typeof (personagem as Partial<HabilidadeEspecial>).usarHabilidade === "function";
}

// HERÓIS

const seuZe: Personagem = new Personagem("Seu Zé", 100, 100, 20, 20);
const fredo: Arqueiro = new Arqueiro("Fredo", 100, 100, 25, 25, 4);
const samuel: Guerreiro = new Guerreiro("Samuel", 100, 100, 15, 20, 5);
const diegolas: Guardiao = new Guardiao("Diegolas", 100, 100, 10, 30, 10);

const herois: Personagem[] = [
    seuZe,
    fredo,
    samuel,
    diegolas
];

const heroisTotal: number = herois.length + 1;
let jogoEncerrado: boolean = false;
let heroiSelecionado: Personagem = fredo;

if (heroiSelecionado.getHp() <= 0) {
    throw new Error("O herói não pode ser selecionado pois a sua vida é negativa ou nula.");
}

// INIMIGOS

const gollum: Guerreiro = new Guerreiro("Gollum", 40, 45, 20, 10);
const saruman: Guardiao = new Guardiao("Saruman", 60, 100, 15, 18, 20);
const balrog: Guerreiro = new Guerreiro("Balrog do Boleto", 120, 120, 25, 19);

const inimigos: Personagem[] = [
    gollum,
    saruman,
    balrog
]

const inimigosTotal: number = inimigos.length + 1;

// ITENS

const espada = new Item("Espada Curta", 8);
const pocaoVida = new Item("Poção de Vida", 10);
const punhadoFlechas = new Item("Punhado de Flechas", 10);

samuel.equipar(espada);
fredo.equipar(punhadoFlechas);
diegolas.equipar(pocaoVida);

function proximoVivo(): boolean {
    const proximoVivo = herois.find((h) => h.getHp() > 0);
    if (!proximoVivo) {
        jogoEncerrado = true;
        console.clear();
        console.log("TODOS OS HERÓIS MORRERAM! ENCERRANDO O JOGO...");
        return false;
    }

    heroiSelecionado = proximoVivo;
    ultimaFrase = `O herói morreu! ${heroiSelecionado.getNome()} entrou no lugar!`;
    return true;
}

function garantirVivo(): boolean {
    if (heroiSelecionado.getHp() > 0) {
        return true;
    }
    return proximoVivo();
}

// MENUS DO JOGO

let ultimaFrase: string = "";

function mostrarMenu() {
    while (!jogoEncerrado) {
        if (!garantirVivo()) {
            break;
        }

        if (ultimaFrase.length > 0) console.log(ultimaFrase.toUpperCase() + "\n");

        console.clear();
        console.log(`=== O SENHOR DOS MERCADOS II ===\n\n[1] - EXPLORAR\n[2] - ESCOLHER HERÓI\n[3] - VER STATUS\n[4] - STATUS DA JORNADA\n[5] - SAIR`);
        const opt = rls.keyIn("", { limit: "12345" });

        switch (opt) {
            case "1":
                jogar();
                break;

            case "2":
                escolherPersonagem();
                break;

            case "3":
                verStatus();
                break;

            case "4":
                verJornada();
                break;

            case "5":
                console.log("ENCERRANDO O JOGO...");
                jogoEncerrado = true;
                break;
        }
    }
}

function jogar(): void {
    let emCombate = true;
    let inimigoAtual = inimigos[0]

    if (inimigoAtual.getHp() <= 0) {
        throw new Error ("O inimigo está morto e não pode atacar.")
    }

    while (emCombate && !jogoEncerrado) {
        if (!garantirVivo()) {
            emCombate = false;
            break;
        }

        console.clear();
        if (ultimaFrase.length > 0) {
            console.log(ultimaFrase.toUpperCase() + "\n");
            ultimaFrase = "";
        }

        console.log(`HERÓI: ${heroiSelecionado.getNome()} (${heroiSelecionado.getHp()} HP) | ALVO: ${samuel.getNome()} (${samuel.getHp()} HP)\n`.toUpperCase());
        console.log(`[1] - ATACAR\n[2] - SELECIONAR PERSONAGEM\n[3] - HABILIDADE ESPECIAL\n[4] - VER STATUS\n[5] - FUGIR`);
        const optJg = rls.keyIn("", { limit: "12345" });

        switch (optJg) {
            case "1": {
                const dano = heroiSelecionado.atacar(samuel);
                console.log(`\n${heroiSelecionado.getNome()} causou ${dano} de dano/efeito em ${samuel.getNome()}.`);
                rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");
                if (!garantirVivo()) {
                    emCombate = false;
                }

                if ()
                break;
            }

            case "2": {
                escolherPersonagem();
                break;
            }

            case "3": {
                if (!temHabilidadeEspecial(heroiSelecionado)) {
                    console.log(`\n${heroiSelecionado.getNome()} não possui habilidade especial.`);
                    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");
                    break;
                }

                const alvoHabilidade = heroiSelecionado instanceof Guardiao ? heroiSelecionado : samuel;
                const resultado = heroiSelecionado.usarHabilidade({ alvo: alvoHabilidade });
                console.log(`\nHabilidade especial de ${heroiSelecionado.getNome()} aplicada! Valor: ${resultado}`);
                rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");
                if (!garantirVivo()) {
                    emCombate = false;
                }
                break;
            }

            case "4": {
                verStatus();
                break;
            }

            case "5": {
                ultimaFrase = `${heroiSelecionado.getNome()} fugiu da exploração.`;
                emCombate = false;
                break;
            }
        }
    }
}

function escolherPersonagem() {
    console.clear();
    console.log(`HERÓI SELECIONADO: ${heroiSelecionado.getNome().toUpperCase()}\n`);

    const vivos = herois.filter((h) => h.getHp() > 0);
    if (vivos.length === 0) {
        jogoEncerrado = true;
        console.log("NENHUM HERÓI VIVO! ENCERRANDO O JOGO...");
        return;
    }

    let heroiOpt = "";
    vivos.forEach((heroi, index) => {
        const numero = index + 1;
        console.log(`[${numero}] - ${heroi.getNome()} [${heroi.getHp()} / ${heroi.getMaxHp()} HP]`.toUpperCase());
        heroiOpt += String(numero);
    });

    const optPr = Number(rls.keyIn("", { limit: heroiOpt }));
    heroiSelecionado = vivos[optPr - 1];
    ultimaFrase = `O herói ${heroiSelecionado.getNome()} foi selecionado!`;
}

function verStatus() {
    console.clear();
    console.log("=== STATUS DO JOGADOR ===");
    console.log(heroiSelecionado.getStatus());
    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");
    ultimaFrase = "";
}

function verJornada() {
    console.log();
    console.log("=== STATUS DA JORNADA ===\n");
    console.log(`HERÓIS VIVOS: ${herois.length} / ${heroisTotal}`);
    console.log(`INIMIGOS RESTANTES: ${inimigos.length} / ${inimigosTotal}`);
}

mostrarMenu();