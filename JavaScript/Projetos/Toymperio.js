class Lutadores {
    #vida

    constructor(nome, vidamaxima = 100) {
        this.nome = nome
        this.#vida = vidamaxima
        this.danobase = 5;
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
    #mascarou = false
    #cooldown = 0

    constructor(nome, PoderSagrado = 10) {
        super(nome)

        this.#podersagrado = PoderSagrado
    }
    
    get podersagrado() {
        return this.#podersagrado
    }

    mascarar( alvo ) {
        this.#mascarou = true
        this.curar( 100 )
        this.atacar( alvo )
        this.atacar( alvo )
    }

    atacar( alvo ) {
        const dano = this.#podersagrado > 0 ? this.#podersagrado : this.danobase
        alvo.receberdano( dano, this )

        if (this.#podersagrado > 0) {
            this.#podersagrado--
        } else {
            this.#cooldown++

            if (this.#cooldown === 2) {
                this.#podersagrado += 15
                this.#cooldown = 0
            } 
        }
        
        if (this.#podersagrado <= 3 && !this.#mascarou) { 
            this.mascarar(alvo)
        }
    }
}

class demonios extends Lutadores {
    #poderdemoniaco

    constructor(nome, PoderDemoniaco = 10) {
        super(nome)
        this.#poderdemoniaco = PoderDemoniaco
    }

    get PoderDemoniaco () {
        return this.#poderdemoniaco
    }

    atacar( alvo ) {
        alvo.receberdano(this.#poderdemoniaco, this)
        this.#poderdemoniaco--
    }

    receberdano(dano, alvo) {
        super.receberdano(dano)
        if (alvo) {
            alvo.receberdano(this.#poderdemoniaco / 4)
        }
    }
}


const novocara = new Sagrados("lucas", 5)
const outrocara = new Sagrados("Master", 10)

while (novocara.estaVivo && outrocara.estaVivo) {
    novocara.atacar(outrocara)
    if (outrocara.estaVivo) {
        outrocara.atacar(novocara)
    }
}