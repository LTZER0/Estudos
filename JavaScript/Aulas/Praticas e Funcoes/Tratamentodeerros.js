function contarletras() {
    try {
        console.log(produto.nome.length);
    } catch( erro ) {
        tratarerro( erro )
    } /* finally {
        console.log("finally");
    } */
    
}

function tratarerro( erro ) {
    throw new Error("Codigo do erro: 164")
}

let oi = "OI"
const produto = {
    nom: "Notebook",
    preco: 1200
}

contarletras(produto)
