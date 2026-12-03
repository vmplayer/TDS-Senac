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

let estagio: number = 0
function enfrentarInimigo(): string | void {
    while (true) {
        console.clear();
        console.log(`INIMIGO ${inimigos[estagio]}/${inimigos.length + 1}: ${inimigos[estagio].getNome().toUpperCase()}`);
        console.log("\n[1] - ATACAR\n[2] - USAR HABILIDADE\n[3] - DESISTIR")
        let optIni = rls.keyIn('', { limit: '123' });
        switch (optIni) {
            case '1':
                heroiSelecionado.atacar(inimigos[estagio] as unknown as Personagem);
                break;
            case '2':
                heroiSelecionado.defHabilidade()
        }
    }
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
const Fredo: Arqueiro = new Arqueiro("Fredo", 110, 17, 18, 10); // A vida dele vai ficar em 100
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

chamarMenu();
