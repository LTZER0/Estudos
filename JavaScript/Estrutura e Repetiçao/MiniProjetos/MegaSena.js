const megasena = []
const cartela = []
let numeroacertado = 0;
const seusnumeros = [ 6 , 27 , 42 , 37 , 31 , 22 ]

for (let i = 0; i < 6; i++) {
    let numerosena = Math.floor(Math.random() * 60)
    if (megasena.includes(numerosena)) {
        i--
    } else {
        megasena.push(numerosena)
    }
}

megasena.sort((a, b) => a - b)
seusnumeros.sort((a, b) => a - b)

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

SuaCartela(seusnumeros[0], seusnumeros[1], seusnumeros[2], seusnumeros[3], seusnumeros[4], seusnumeros[5])
console.log(`Numeros sorteados da  MegaSena ${megasena}`)
console.log(`Seus Numeros: ${seusnumeros}`);

switch (numeroacertado) {
    case 0:
        console.log("Voce nao acertou nenhum numero :D");
        
    case 1:
        console.log(`Voce acertou ${numeroacertado} Numero`);
        break;
    case 2:
        console.log(`Voce acertou ${numeroacertado} Numeros`);
        break;
    case 3:
        console.log(`Voce acertou ${numeroacertado} Numeros`);
        break;
    case 4:
        console.log(`Voce acertou ${numeroacertado} Numeros`);
        break;
    case 5:
        console.log(`Voce acertou ${numeroacertado} Numeros`);
        break;
    case 6:
        console.log(`Voce acertou ${numeroacertado} Numeros`);
        console.log("VOCE GANHOU A MEGASENA ( 5 Mil reais )")
        break;
}