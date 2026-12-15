class Lutadores {
    #vida

    constructor(nome, vidamaxima = 100) {
        this.nome = nome
        this.#vida = vidamaxima
        this.danobase = 555;
    }

    get vida() {
        console.log(this.#vida);
        return this.#vida
    }

    get estaVivo() {
        return this.#vida > 0;
    }
    
    receberdano( dano ) {
        this.#vida -= dano
        console.log(`${this.nome} recebeu ${dano} de dano`);

        if (this.#vida <= 0) {
            this.#vida = 0
        }
        return this.vida
    }

    atacar( alvo ) {
        alvo.receberdano( this.danobase )
    }

    curar( cura ) {
        if (!this.estaVivo) {
            console.log("Morreu, nao pode ser curado");
        } else {
            this.#vida += cura
            return this.vida
        }
    }
}

class Sagrados extends Lutadores {
    #podersagrado
    #vida

    constructor(nome, PoderSagrado = 10) {
        super(nome)
        this.#vida = 200
        this.#podersagrado = PoderSagrado
    }

    get vida() {
        return this.#vida
    }

    get podersagrado() {
        return this.#podersagrado
    }

    atacar( alvo ) {
        alvo.receberdano( this.#podersagrado )
        this.#podersagrado--

        if (this.#podersagrado <= 3) { 

            this.#podersagrado *= 10
        }
    }

    mascarar() {
        this.#vida += 100
        this.#podersagrado += 10
    }
}


const novocara = new Sagrados("lucas", 120)
const outrocara = new Sagrados("Master", 110)

while ( novocara.vida > 0 || outrocara.vida > 0) {
    novocara.atacar(outrocara)
    novocara.mascarar()
    outrocara.atacar(novocara)
}