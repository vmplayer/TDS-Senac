import { ProdutoController } from "./controller/ProdutoController";
import { ProdutoView } from "./view/ProdutoView";

const controller = new ProdutoController();
const view = new ProdutoView();

view.exibirTitulo();

const produto = controller.cadastrarProduto(1, "Teclado", 150, 5);

if (produto !== null) {
    view.exibirMensagem("Produto cadastrado com sucesso!");
    view.exibirProduto(produto);

    if (controller.venderProduto(2)) {
        view.exibirMensagem("Venda de 2 unidades realizada!");
    } else {
        view.exibirMensagem("Não foi possível realizar a venda.");
    }
    view.exibirProduto(produto);

    if (controller.venderProduto(10)) {
        view.exibirMensagem("Venda realizada!");
    } else {
        view.exibirMensagem("Venda recusada: quantidade inválida ou estoque insuficiente.");
    }
    view.exibirProduto(produto);

    if (controller.reporEstoque(4)) {
        view.exibirMensagem("Reposição de 4 unidades realizada!");
    } else {
        view.exibirMensagem("Reposição recusada.");
    }
    view.exibirProduto(produto);
} else {
    view.exibirMensagem("Não foi possível cadastrar o produto.");
}
