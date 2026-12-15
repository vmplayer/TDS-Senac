import { Produto } from "../model/Produto";

export class ProdutoView {
    exibirTitulo(): void {
        console.log("================================");
        console.log("🛒 CONTROLE DE PRODUTOS MVC");
        console.log("================================");
    }

    private moeda(valor: number): string {
        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    exibirProduto(produto: Produto): void {
        console.log("Código: " + produto.id);
        console.log("Produto: " + produto.nome);
        console.log("Preço: " + this.moeda(produto.preco));
        console.log("Estoque: " + produto.obterEstoque());
        console.log("Total em estoque: " + this.moeda(produto.calcularTotal()));
        console.log("================================");
    }

    exibirMensagem(mensagem: string): void {
        console.log(mensagem);
    }
}