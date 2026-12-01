import { Produto } from "../model/Produto";

export class ProdutoController {
    private produto: Produto | null = null;

    cadastrarProduto(id: number, nome: string, preco: number,
        estoque: number): Produto | null {
        try {
            const novoProduto = new Produto(id, nome, preco, estoque);
            this.produto = novoProduto;
            return novoProduto;
        } catch (erro) {
            if (erro instanceof Error) {
                return null;
            }
            throw erro;
        }
    }

    obterProduto(): Produto | null {
        return this.produto;
    }

    venderProduto(quantidade: number): boolean {
        if (this.produto === null) {
            return false;
        }
        return this.produto.vender(quantidade);
    }

    reporEstoque(quantidade: number): boolean {
        if (this.produto === null) {
            return false;
        }
        return this.produto.repor(quantidade);
    }
}