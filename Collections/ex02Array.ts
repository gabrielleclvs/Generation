import readlineSync = require("readline-sync");

const numero: number [] = [2, 5, 1, 3, 4, 9, 7, 8, 10, 6];

const numDigitado: number = readlineSync.questionInt("Digite o numero que voce deseja encontrar: ")

const posicao = numero.indexOf(numDigitado);

if (posicao !== -1) {
    console.log(`O numero ${numDigitado} está localizado na posiçao: ${posicao} `)
}else {
    console.log (`\nO número ${numDigitado} não foi encontrado!`);
}