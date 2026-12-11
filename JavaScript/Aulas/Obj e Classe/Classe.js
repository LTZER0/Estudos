import PromptSync from "prompt-sync";
const prompt = PromptSync();

/*
const hotel = {
    quartos: 20,
    ocupados: 10,
    piscinas: 2,
    Disponivel: function(){
        let res = this.quartos - this.ocupados
        return `Disponivel: ${res}`
    }
}

hotel.quartos = 15
delete hotel.piscinas
console.log(hotel.piscinas)
console.log(hotel.Disponivel())
*/

/*
const qtdepiscinas = prompt("Quantas piscinas?")

const hotel = new Object()

hotel.quartos = 10;
hotel.piscinas = qtdepiscinas;

console.log(`${hotel.piscinas} Piscinas`)
*/

/*
class Hotel {
    constructor(nome, id, qtdequartos, qtdecamas, qtdebanheiros) {
        this.Nome = nome

        this.Quartos = {  
            id: id,
            Quantidade: qtdequartos,
            Camas: qtdecamas,
            Banheiros: qtdebanheiros
        };
    }
}

let i = 1;
let Hoteis = []

while (true) {

    console.log("--- Sistema de gerenciamento de Hoteis --- \n 1. Adicionar Hotel \n 2.Verificar Hoteis \n 3.Configurar Quartos \n 4. Sair do sistema");
    
    let escolha = Number(prompt())

    if (escolha === 1) {

        console.log("Qual o nome do hotel?");
        let nome = prompt("")
        
        console.log("Quantos Quartos tem seu Hotel?");
        let qtdequartos = Number(prompt())

        const hotel = new Hotel(nome, i, qtdequartos)
        Hoteis.push(hotel)
        i++;
    }

    else if (escolha === 2) {
        for (let j = 0; j < Hoteis.length; j++) {
            console.log(` -- Nome do Hotel: ${Hoteis[j].Nome} -- \n Quantidade de Quartos: ${Hoteis[j].Quartos.Quantidade}`);
        }
    }

    else if (escolha === 4) {
        break;
    }
}

*/

/*
class Usuario {
    constructor() {
        this.email = ""
        this.senha = ""
        this.Subtotal = 0;
    }

    registrar(Regemail, Regsenha) {
        this.email = Regemail
        this.senha = Regsenha

        console.log("Usuario Registrado");
    }

    logar(logmail, logsenha) {

        if (logsenha === this.senha && logmail === this.email) {
            console.log("Voce entrou na conta");
        } else {
            if (logsenha !== this.senha && logmail !== this.email) {
                console.log("Suas Credenciais estao incorretas");
            } else if (logmail !== this.email) {
                console.log("Email Incorreto");
            } else {
                console.log("Senha Incorreta");
            }
        }
    }

}

const EMAIL = prompt("DIGITE SEU EMAIL: ")
const SENHA = prompt("DIGITE SUA SENHA: ")

const novouser = new Usuario()
novouser.registrar(EMAIL, SENHA)

console.log("Entre na sua conta");

console.log("Qual seu email?");

const EmailLogin = prompt("Login - Email: ")
const SenhaLogin = prompt("Login - Senha: ")
novouser.logar(EmailLogin, SenhaLogin)

*/\\/*

class Produto {
    constructor(nome, preco) {
        this.nome = nome
        this._preco = preco
    }

    set preco(NovoPreco) {
        if (NovoPreco <= 0) {
            console.log("seu produto tem que ser maior que zero")
        } else {
            console.log(`Novo Preco: ${NovoPreco}`);
            this._preco = NovoPreco;
        }
    }

    get preco() {
        return "R$" + this._preco
    }
}

const camiseta = new Produto("Camiseta", 50);

console.log(camiseta.preco); // Deve mostrar: R$ 50

camiseta.preco = -20;        // Deve mostrar: Erro: o preço precisa ser maior que zero!
console.log(camiseta.preco); // Deve continuar mostrando: R$ 50

camiseta.preco = 80;
console.log(camiseta.preco); // Deve mostrar: R$ 80

*/