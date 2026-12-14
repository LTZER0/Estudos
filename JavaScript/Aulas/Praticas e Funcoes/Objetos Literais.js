let nome = "Notebook"
let preco = 1200

const produto = {
    nome,
    preco,
    exibirproduto() {
        console.log(`Nome: ${this.nome} | Valor: ${this.preco}`);
    }
}

console.log(produto.exibirproduto());
