import { Arqueiro } from "./Arqueiro";
import { Guardiao } from "./Guardiao";
import { Guerreiro } from "./Guerreiro";
import { HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";
import { Item } from "./Item";
import { Personagem } from "./Personagem";

import * as rls from "readline-sync";

function temHabilidadeEspecial(personagem: Personagem): personagem is Personagem & HabilidadeEspecial {
    return typeof (personagem as Partial<HabilidadeEspecial>).usarHabilidade === "function";
}

const vermelho = "\x1b[31m";
const reset = "\x1b[0m";

// HERÓIS
const seuZe: Personagem = new Personagem("Seu Zé", 100, 100, 20, 20);
const fredo: Arqueiro = new Arqueiro("Fredo", 100, 100, 25, 25, 4);
const samuel: Guerreiro = new Guerreiro("Samuel", 100, 100, 15, 20, 5);
const diegolas: Guardiao = new Guardiao("Diegolas", 100, 100, 10, 30, 10);

const herois: Personagem[] = [seuZe, fredo, samuel, diegolas];
const heroisTotal: number = herois.length;

let jogoEncerrado: boolean = false;
let heroiSelecionado: Personagem = fredo;

if (heroiSelecionado.getHp() <= 0) {
    throw new Error("O herói não pode ser selecionado pois a sua vida é negativa ou nula.");
}

// INIMIGOS
const gollum: Guerreiro = new Guerreiro("Gollum", 40, 45, 20, 10, 2);
const saruman: Guardiao = new Guardiao("Saruman", 60, 100, 15, 18, 20);
const balrog: Guerreiro = new Guerreiro("Balrog do Boleto", 120, 120, 25, 19, 5);

const inimigos: Personagem[] = [gollum, saruman, balrog];
const inimigosTotal: number = inimigos.length;
let indiceInimigo: number = 0;

function getInimigoAtual(): Personagem | undefined {
    return inimigos[indiceInimigo];
}

// ITENS
const espada = new Item("Espada Curta", 8);
const pocaoVida = new Item("Poção de Vida", 10);
const punhadoFlechas = new Item("Punhado de Flechas", 10);

samuel.equipar(espada);
fredo.equipar(punhadoFlechas);
diegolas.equipar(pocaoVida);

let ultimaFrase: string = "";

function proximoVivo(): boolean {
    const proximo = herois.find((h) => h.getHp() > 0);
    if (!proximo) {
        jogoEncerrado = true;
        console.clear();
        console.log("TODOS OS HERÓIS MORRERAM! ENCERRANDO O JOGO...");
        return false;
    }

    heroiSelecionado = proximo;
    ultimaFrase = `O herói morreu! ${heroiSelecionado.getNome()} entrou no lugar!`;
    return true;
}

function garantirVivo(): boolean {
    if (heroiSelecionado.getHp() > 0) {
        return true;
    }
    return proximoVivo();
}

function avancarInimigo(): boolean {
    indiceInimigo++;

    if (indiceInimigo >= inimigos.length) {
        granFinale();
        return false;
    }

    const proximo = inimigos[indiceInimigo];
    if (!proximo) {
        return false;
    }

    ultimaFrase = `Próximo inimigo: ${proximo.getNome()}!`;
    return true;
}

function mostrarMenu(): void {
    while (!jogoEncerrado) {
        if (!garantirVivo()) {
            break;
        }

        console.clear();
        if (ultimaFrase.length > 0) {
            console.log(ultimaFrase.toUpperCase() + "\n");
            ultimaFrase = "";
        }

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
                console.log("\nENCERRANDO O JOGO...");
                jogoEncerrado = true;
                break;
        }
    }
}

function jogar(): void {
    let emCombate = true;

    while (emCombate && !jogoEncerrado) {
        if (!garantirVivo()) {
            emCombate = false;
            break;
        }

        let inimigoAtual = getInimigoAtual();
        if (!inimigoAtual) {
            ultimaFrase = "Não há mais inimigos para enfrentar.";
            break;
        }

        if (inimigoAtual.getHp() <= 0) {
            if (!avancarInimigo()) {
                emCombate = false;
                break;
            }
            inimigoAtual = getInimigoAtual()!;
        }

        console.clear();
        if (ultimaFrase.length > 0) {
            console.log(ultimaFrase.toUpperCase() + "\n");
            ultimaFrase = "";
        }

        console.log(
            `HERÓI: ${heroiSelecionado.getNome()} (${heroiSelecionado.getHp()} HP) | INIMIGO: ${inimigoAtual.getNome()} (${inimigoAtual.getHp()} HP)\n`.toUpperCase()
        );
        console.log(`[1] - ATACAR\n[2] - SELECIONAR PERSONAGEM\n[3] - HABILIDADE ESPECIAL\n[4] - VER STATUS\n[5] - FUGIR`);
        const optJg = rls.keyIn("", { limit: "12345" });

        switch (optJg) {
            case "1": {
                const danoJogador = Math.max(0, heroiSelecionado.atacar(inimigoAtual));
                console.log(`\n${heroiSelecionado.getNome()} causou ${danoJogador} de dano em ${inimigoAtual.getNome()} (HP: ${inimigoAtual.getHp()}).`);

                if (inimigoAtual.getHp() <= 0) {
                    console.log(`${inimigoAtual.getNome()} foi derrotado!`);
                    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");
                    avancarInimigo();
                    emCombate = false;
                    break;
                }

                const danoInimigo = Math.max(0, inimigoAtual.atacar(heroiSelecionado));
                console.log(`${inimigoAtual.getNome()} atacou e causou ${danoInimigo} de dano em ${heroiSelecionado.getNome()} (HP: ${heroiSelecionado.getHp()}).`);
                rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");

                if (!garantirVivo()) {
                    emCombate = false;
                }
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

                const alvoHabilidade = heroiSelecionado instanceof Guardiao ? heroiSelecionado : inimigoAtual;
                const resultado = Math.max(0, heroiSelecionado.usarHabilidade({ alvo: alvoHabilidade }));
                console.log(`\nHabilidade especial de ${heroiSelecionado.getNome()} aplicada! Valor: ${resultado} (HP inimigo: ${inimigoAtual.getHp()}).`);

                if (inimigoAtual.getHp() <= 0) {
                    console.log(`${inimigoAtual.getNome()} foi derrotado!`);
                    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");
                    avancarInimigo();
                    emCombate = false;
                    break;
                }

                const danoInimigo = Math.max(0, inimigoAtual.atacar(heroiSelecionado));
                console.log(`${inimigoAtual.getNome()} atacou e causou ${danoInimigo} de dano em ${heroiSelecionado.getNome()} (HP: ${heroiSelecionado.getHp()}).`);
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

function resetarPersonagens(): void {
    for (const heroi of herois) {
        heroi.restaurarVida();
    }

    for (const inimigo of inimigos) {
        inimigo.restaurarVida();
    }

    indiceInimigo = 0;
    heroiSelecionado = fredo;
    ultimaFrase = "NOVA JORNADA INICIADA!";
    jogoEncerrado = false;
}

function tentarNovamente(): void {
    resetarPersonagens();
}

function granFinale(): void {
    const chefeFinal = inimigos[indiceInimigo] ?? inimigos[inimigos.length - 1];
    const nomeHeroi = heroiSelecionado.getNome().toUpperCase();
    const nomeChefe = chefeFinal ? chefeFinal.getNome().toUpperCase() : "O CHEFE FINAL";

    console.clear();
    console.log(`[${nomeHeroi}]: AGORA, ${nomeChefe}, VOCÊ IRÁ PAGAR PELO QUE VOCÊ FEZ A TODO ESSE REINO.`);
    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");

    console.clear();
    console.log(`[${nomeHeroi}]: O REINO DOS MERCADOS NÃO TE PERTENCE MAIS.`);
    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");

    console.clear();
    console.log(`[${nomeHeroi}]: MORRA`);
    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");

    console.clear();
    console.log(`[${nomeHeroi}]: ${vermelho}MORRA${reset}`);
    rls.keyIn("[ESPACO]: DAR O GOLPE FINAL", { limit: " " });

    console.log(`\n[SISTEMA]: ${nomeChefe} FOI FINALIZADO.`);
    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");

    console.clear();
    console.log(`O REINO DOS MERCADOS FOI LIBERTADO DAS GARRAS DO MAL ABSOLUTO DE ${nomeChefe}.`);
    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");

    console.clear();
    console.log("[1] - TENTAR NOVAMENTE");
    console.log("[2] - ENCERRAR O JOGO");
    const optry: string = rls.keyIn("", { limit: "12" });

    if (optry === "1") {
        tentarNovamente();
        return;
    }

    jogoEncerrado = true;
}

function escolherPersonagem(): void {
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

function verStatus(): void {
    console.clear();
    console.log("=== STATUS DO JOGADOR ===");
    console.log(heroiSelecionado.getStatus());
    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");
    ultimaFrase = "";
}

function verJornada(): void {
    console.clear();
    const heroisVivos = herois.filter((h) => h.getHp() > 0).length;
    const inimigosRestantes = inimigos.filter((i) => i.getHp() > 0).length;

    console.log("=== STATUS DA JORNADA ===\n");
    console.log(`HERÓIS VIVOS: ${heroisVivos} / ${heroisTotal}`);
    console.log(`INIMIGOS RESTANTES: ${inimigosRestantes} / ${inimigosTotal}`);
    rls.keyInPause("\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...");
}

mostrarMenu();