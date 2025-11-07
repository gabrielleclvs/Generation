// Importando a biblioteca readline-sync para permitir entrada de dados pelo teclado
const leia = require('readline-sync');

let vetorNum = [2, 5, 1, 3, 4, 9, 7, 8, 10, 6];

let numero = leia.questionInt ("Digite o numero que voce quer encontrar?: ");

// variável de controle para saber se encontrou
let encontrado= false;

for (let posicao = 0; posicao < vetorNum.length; posicao++) {

    if (vetorNum[posicao] === numero) {
        console.log(`O número ${numero} está localizado na posição: ${posicao}`);
        encontrado = true;
        break; // Para o laço quando encontrar
    }
}

// se não encontrou, mostra mensagem
if (!encontrado) {
    console.log(`O número ${numero} não foi encontrado!`);
}