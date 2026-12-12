// Criar um sistema de conta bancaria

// Conta
// Titular
// Saldo
// Conta titular com taxa de 2% no saque
// Conta poupanca gerando 0.05 ao dia

class Conta {
    #saldo;

    constructor(nome, saldoinicial = 0) {
        this.Titular = nome;
        this.#saldo = saldoinicial;

    }

    get saldo() {
        return this.#saldo
    }

    depositar(valor) {

        if (valor > 0) {
            console.log(`voce depositou R$ ${valor}`)
            this.#saldo += valor

            return `Saldo: R$ ${this.saldo}`

        } else {
            console.log("Voce precisa depositar ao menos 1 real")
        }
    }

    sacar(valor) {
        if (this.#saldo >= valor && valor > 0) {
            console.log(`Voce sacou R$ ${valor}`);
            this.#saldo -= valor

            return `Saldo: R$ ${this.saldo}`
        } else {
            return `Sem dinheiro para sacar. \nSaldo: R$ ${this.saldo}`
        }
    }

    verextrato() {
        return `Titular: ${this.Titular} | Saldo: R$ ${this.saldo}`
    }
}

class ContaCorrente extends Conta {
    constructor(nome, saldoinicial = 0, taxasaque = 2) {
        super(nome, saldoinicial)
        this.taxasaque = taxasaque
    }

    sacar(valor) {
        const valorfinal = valor + this.taxasaque
        return super.sacar(valorTotal);
    }
}

class ContaPoupanca extends Conta {
    constructor(nome, saldoinicial = 0, taxapoupanca = 0.05) {
        super(nome, saldoinicial)
        this.taxapoupanca = taxapoupanca
    }

    aplicarRendimento() {
        const rendimento = this.saldo * this.taxapoupanca;
        this.depositar(rendimento);
    }
}

const poupanca = new ContaPoupanca("Lucas", 200, 0.10);
poupanca.aplicarRendimento();
console.log(poupanca.verextrato()); // Tem que mostrar Saldo: R$ 220