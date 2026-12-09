import PromptSync from "prompt-sync";
const prompt = PromptSync();

// Receber do user 2 numeros, e dele somar e multiplicar ate o usuario sair do programa.

const historicosoma = [];
const historicomult = [];

let qtdesoma = 1;
let qtdemult = 1;

console.log("Bem-Vindo ao sistema de Multiplicacao e Soma: ");

while (true) {
    console.log("Digite Qualquer texto para fechar");
    
    let numero1 = Number(prompt("Digite seu primeiro numero."));

    if (Number.isNaN(numero1)) { break; }

    let numero2 = Number(prompt("Digite seu segundo numero."));

    if (Number.isNaN(numero2)) { break; }

    let soma = numero1 + numero2
    let mult = numero1 * numero2

    console.log(`${numero1} + ${numero2} = ${soma}`);
    console.log(`${numero1} * ${numero2} = ${mult}`);

    const textosoma = `${qtdesoma}- ${numero1} + ${numero2} = ${soma}`
    const textomult = `${qtdemult}- ${numero1} * ${numero2} = ${mult}`

    historicosoma.push(textosoma)
    historicomult.push(textomult)

    qtdemult++
    qtdesoma++
}

console.log("Sistema encerrado")
console.log("Sistema encerrado");

console.log("\n--- Histórico de Somas ---");
console.log(historicosoma.join("\n"));

console.log("\n--- Histórico de Multiplicações ---");
console.log(historicomult.join("\n"));