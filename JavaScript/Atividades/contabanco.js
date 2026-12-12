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

            return true
        } else {
            return false
        }
    }

    verextrato() {
        return `Titular: ${this.Titular} | Saldo: R$ ${this.saldo}`
    }

    transferir(valor, recebedor) {
        const deucerto = this.sacar(valor)

        if(deucerto) {
            recebedor.depositar(valor)
        }
    }
}

class ContaCorrente extends Conta {
    constructor(nome, saldoinicial = 0, taxasaque = 2) {
        super(nome, saldoinicial)
        this.taxasaque = taxasaque
    }

    sacar(valor) {
        const valorfinal = valor + this.taxasaque
        return super.sacar(valorfinal);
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
console.log(poupanca.verextrato()); 

const contaLucas = new ContaCorrente("Lucas", 100);
const contaAna = new ContaPoupanca("Ana", 200);

contaAna.transferir(50, contaLucas);

console.log(contaAna.verextrato());   // Saldo: R$ 150
console.log(contaLucas.verextrato()); // Saldo: R$ 150