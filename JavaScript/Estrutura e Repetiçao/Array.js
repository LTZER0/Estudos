const array = [1, 2, 3, 4, 5, 6, 7]

let soma = 0;

for (let index = 0; index < array.length; index++) {
    soma += array[index]
    console.log(`${soma} + ${array[index]} = ${soma + array[index]}`)
}