let numeromax = 1000;
const numeros = [];
let somatotal = 0;

// Pegar os numeros pares ate o numeromax e somalos no final.
for (let i = 1; i <= numeromax; i++) {
    if (i % 2 === 0) {
        numeros.push(i)
        somatotal += i
    }
}

console.log(`Numeros Pares: [ ${numeros} ]`)
console.log(`A soma dos numeros pares ate ${numeromax} eh: ${somatotal}`);