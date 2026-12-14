// Usei IA nas partes que me prendi.

class Personagem {
  #vida;

  constructor(nome, vidaMaxima = 100) {
    this.nome = nome;
    this.vidaMaxima = vidaMaxima;
    this.#vida = vidaMaxima;
    this.danoBase = 5;
  }

  get vida() {
    return this.#vida;
  }

  get estaVivo() {
    return this.#vida > 0;
  }

  receberDano(valor) {
    this.#vida -= valor;
    if (this.#vida < 0) {
      this.#vida = 0;
    }
  }

  curar(valor) {
    if (!this.estaVivo) {
      console.log(`${this.nome} já foi derrotado e não pode ser curado.`);
      return;
    }

    this.#vida += valor;
    if (this.#vida > this.vidaMaxima) {
      this.#vida = this.vidaMaxima;
    }
    console.log(`${this.nome} recuperou vida! HP atual: ${this.#vida}/${this.vidaMaxima}`);
  }

  atacar(alvo) {
    alvo.receberDano(this.danoBase);
    console.log(`${this.nome} atacou ${alvo.nome} e causou ${this.danoBase} de dano.`);
  }
}

class Guerreiro extends Personagem {
  constructor(nome, forca) {
    super(nome, 120);
    this.forca = forca;
  }

  atacar(alvo) {
    let danoFinal = this.forca;

    if (this.vida < 30) {
      danoFinal = this.forca * 4;
      console.log(`${this.nome} entrou em FÚRIA!`);
    }

    alvo.receberDano(danoFinal);
    console.log(`${this.nome} acertou ${alvo.nome} causando ${danoFinal} de dano.`);
  }
}

class Mago extends Personagem {
  #mana = 50;

  constructor(nome, poderMagico) {
    super(nome);
    this.poderMagico = poderMagico;
  }

  get mana() {
    return this.#mana;
  }

  atacar(alvo) {
    if (this.#mana >= 20) {
      this.#mana -= 20;
      const danoMagico = this.poderMagico * 1.5;
      alvo.receberDano(danoMagico);
      console.log(
        `${this.nome} lançou Bola de Fogo em ${alvo.nome} causando ${danoMagico} de dano! (Mana: ${this.#mana})`
      );
    } else {
      this.#mana += 15;
      alvo.receberDano(this.danoBase);
      console.log(
        `${this.nome} está sem mana! Descansou (+15 mana) e causou ${this.danoBase} de dano físico em ${alvo.nome}.`
      );
    }
  }
}

class TheRedDragon extends Personagem {
  constructor(nome, PoderMagico = 30) {
    super(nome, 350)
    this.boladefogo = PoderMagico
  }

  atacar(alvo) {
    let danoBase = this.boladefogo
    alvo.receberDano(danoBase)
    console.log(`${this.nome} acertou ${alvo.nome} causando ${danoBase} de dano.`);;
  }
}

class Arena {
  iniciarDuelo(lutador1, lutador2) {
    console.log(`=== DUELO INICIADO: ${lutador1.nome} vs ${lutador2.nome} ===\n`);

    let vez = Math.floor(Math.random() * 2);
    let rodada = 1;

    while (lutador1.estaVivo && lutador2.estaVivo) {
      console.log(`--- Rodada ${rodada} ---`);

      if (vez === 0) {
        lutador1.atacar(lutador2);
        vez = 1;
      } else {
        lutador2.atacar(lutador1);
        vez = 0;
      }

      console.log(
        `Placar: ${lutador1.nome} [${lutador1.vida}/${lutador1.vidaMaxima} HP] | ${lutador2.nome} [${lutador2.vida}/${lutador2.vidaMaxima} HP]\n`
      );
      rodada++;
    }

    const vencedor = lutador1.estaVivo ? lutador1.nome : lutador2.nome;
    console.log(`=== FIM DE LUTA! Vencedor: ${vencedor} ===`);
  }
}

const Lucas = new Guerreiro("LucaToy", Math.floor(Math.random() * 500));
const Gaucho = new TheRedDragon("O DRAGAO VERMELHO", Math.floor(Math.random() * 500));
const arena = new Arena();

arena.iniciarDuelo(Lucas, Gaucho);