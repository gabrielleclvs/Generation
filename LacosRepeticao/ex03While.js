// Importando a biblioteca readline-sync para permitir entrada de dados pelo teclado
const leia = require('readline-sync');

//para contagem
let menor21= 0;
let maior50= 0;
let idade= 0; //armazenar a idade digitada

//Enquanto for verdadeiro faça
while(true){
    idade = leia.questionInt("Digite uma  idade: ");

    if (idade < 0 ){ //botão de saída
        break;
    }
    if (idade < 21){
        menor21++;
    }
    if (idade > 50){
        maior50++
    }

}
console.log(`\nTotal de pessoas menores de 21 anos: ${menor21}`);
console.log(`Total de pessoas maiores de 50 anos: ${maior50}`);

