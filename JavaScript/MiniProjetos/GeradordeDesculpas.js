const fraseinicio = [
    "Eu tava",
    "Ontem",
    "Mais Cedo"
];

const frasemeio = [
    "No metro",
    "No sesi Senai Luziania",
    "No banheiro"
];

const frasefim = [
    "Tomando Acai",
    "Fazendo o necessario",
    "Dormindo"
];

const sorteio1 = Math.floor(Math.random() * 3)
const sorteio2 = Math.floor(Math.random() * 3)
const sorteio3 = Math.floor(Math.random() * 3)

const frase = `${fraseinicio[sorteio1]} ${frasemeio[sorteio2]} ${frasefim[sorteio3]}`

console.log(frase);

