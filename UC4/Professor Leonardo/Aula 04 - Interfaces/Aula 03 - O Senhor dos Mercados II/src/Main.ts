import * as rls from 'readline-sync';
import { Personagem } from './Personagem';
import { Guerreiro } from './Guerreiro';
import { Arqueiro } from './Arqueiro';
import { Inimigo } from './Inimigo';

function chamarMenu(): void {
    let executando: boolean = true;

    while (executando) {
        console.clear();
        console.log(ultimaFrase);
        console.log(`\n === O SENHOR DOS MERCADOS II ===\n[1] - ENFRENTAR INIMIGO\n[2] - SELECIONAR UM HERÓI\n[3] - VER STATUS\n[4] - FECHAR O JOGO\n\nHERÓI SELECIONADO: ${heroiSelecionado.getNome().toUpperCase()}`);
        const opcao = rls.keyIn('', { limit: '1234' });

        switch (opcao) {
            case '1':
                enfrentarInimigo()
                break;
            case '2':
                selecionarHeroi();
                break;
            case '3':
                verStatus();
                break;
            case '4':
                console.log('FECHANDO O JOGO...');
                return;
        }
    }
}

let estagio = 0
function enfrentarInimigo() {
    console.clear();
    console.log(`INIMIGO ${inimigos[estagio]}/${inimigos.length + 1}: ${inimigos[estagio].getNome().toUpperCase()}`);
    rls.keyInPause('\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...');
    ultimaFrase = '';
    estagio++;
}

function selecionarHeroi(): void {
    console.clear();
    console.log('=== SELECIONE UM PERSONAGEM ===');
    let numHerois = '';

    herois.forEach((heroi, i) => {
        console.log(`[${i + 1}] - ${heroi.getNome().toUpperCase()}`);
        numHerois += (i + 1).toString();
    })
    let opcao2: any = Number(rls.keyIn('', { limit: numHerois + 1 }));
    
    heroiSelecionado = herois[opcao2 - 1];
    ultimaFrase = `O HERÓI ${heroiSelecionado.getNome().toUpperCase()} FOI SELECIONADO!`;
}

function verStatus(): void {
    console.clear();
    console.log(heroiSelecionado.exibirStatus());
    rls.keyInPause('\nPRESSIONE QUALQUER TECLA PARA CONTINUAR...');
    ultimaFrase = '';
}

const seuZe: Guerreiro = new Guerreiro("Seu Zé", 70, 17, 26);
const Fredo: Arqueiro = new Arqueiro("Fredo", 80, 17, 18, 10);
const Samuel: Personagem = new Personagem("Samuel", 60, 15, 16);
const Diegolas: Personagem = new Personagem("Diegolas", 65, 12, 13);

const herois: Personagem[] = [
    seuZe,
    Fredo,
    Samuel,
    Diegolas
];

const SuperXandao: Inimigo = new Inimigo("Super Xandão", 100, 10, 8);
const LeoSouzaSenac: Inimigo = new Inimigo("Dono do Senac", 50, 5, 6);
const BalrogBoleto: Inimigo = new Inimigo("Balrog do Boleto", 100, 20, 10);

const inimigos: Inimigo[] = [
    SuperXandao,
    LeoSouzaSenac,
    BalrogBoleto
];

let heroiSelecionado: Personagem = seuZe;
let ultimaFrase: string = "";

if (heroiSelecionado.getHP <= 0) {
    herois.pop(herois[heroiSelecionado]);
    console.log(`O herói ${heroiSelecionado.getNome()} foi morto.`)
    heroiSelecionado = herois[0];

    if (!heroiSelecionado) {
        "Fim de jogo!";
        Node.
    }
}

if (inimigoSelecionado.getHP <= 0) {
    inimigos.pop(inimigos[inimigoSelecionado]);
    console
}

chamarMenu();
