import { AtendimentoController } from './controller/AtendimentoController';
import { AtendimentoView } from './view/AtendimentoView';

const controller =
    new AtendimentoController();

const view =
    new AtendimentoView();

const cliente =
    controller.cadastrarCliente(
        1,
        "Melissa Siduoski Dutra",
        "045.141.600-75",
        "(51) 9",
        "melestafaltando@hotmail.com"
    );

const animal =
    controller.cadastrarAnimal(
        1,
        "Thor",
        "Cachorro",
        "Golden Retriever",
        4,
        32.5
    );

const veterinario =
    controller.cadastrarVeterinario(
        1,
        "Dra. Camila Martins",
        "CRMV-RS 12345",
        "Clínica Geral"
    );

const servico =
    controller.cadastrarServico(
        1,
        "Consulta veterinária",
        150,
        40
    );

const atendimento =
    controller.realizarAtendimento(
        1,
        "2026-07-22",
        "Animal apresentou falta de apetite."
    );

console.clear();
view.exibirTitulo();
view.exibirCliente(cliente);
if (animal) view.exibirAnimal(animal); // Por algum motivo se não colocar o if, dá problema.
view.exibirVeterinario(veterinario);

controller.finalizarAtendimento();
