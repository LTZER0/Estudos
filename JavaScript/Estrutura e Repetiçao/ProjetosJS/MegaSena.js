const megasena = []
const cartela = []
let numeroacertado = 0;

for (let i = 0; i < 6; i++) {
    let numerosena = Math.floor(Math.random() * 99)
    megasena.push(numerosena)
}

megasena.sort((a, b) => a - b)
console.log(megasena);

function SuaCartela(num1, num2, num3, num4, num5, num6) {
    cartela.push(num1, num2, num3, num4, num5, num6)
    
    for (let i = 0; i < megasena.length; i++) {
        for (let j = 0; j < cartela.length; j++) {
            if (megasena[i] === cartela[j]) {
                numeroacertado++
            }
        }
    }
    return numeroacertado
}

console.log(SuaCartela(10, 21, 34, 45, 67, 88))