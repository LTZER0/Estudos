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

    constructor(nome, PoderSagrado = 10) {
        super(nome)

        this.#podersagrado = PoderSagrado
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

    mascarar(alvo) {
        this.curar( 100 )
        this.atacar( alvo )
    }
}


const novocara = new Sagrados("lucas", 20)
const outrocara = new Sagrados("Master", 10)

while ( novocara.vida > 0 && outrocara.vida > 0) {
    novocara.atacar(outrocara)
    outrocara.atacar(novocara)
}