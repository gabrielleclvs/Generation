// Importando a biblioteca 
const leia = require('readline-sync');

let num, contador

// Variáveis para contar números pares e ímpares
let pares= 0;
let impares= 0;  

// Laço de repetição FOR para ler 10 números
for (contador = 1; contador <= 10; contador++){

    num= leia.questionInt(`Digite o ${contador}º numero:`)

// Verifica se o número é par ou ímpar usando o operador módulo %
    if (num % 2 === 0) {
    pares++; // Se for par, incrementa a contagem de pares
  } else {
    impares++; // Se for ímpar, incrementa a contagem de ímpares
  }
}
    
console.log(`\nTotal de numeros pares: ${pares}`);
console.log(`Total de numeros impares: ${impares}`);
   