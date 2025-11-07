import readlineSync = require("readline-sync");

const numeros: Set<number> = new Set<number>([2, 5, 1, 3, 4, 9, 7, 8, 10, 6]);

console.log("List");   //vai mostrar os números do Set (como no exemplo)
for (let numero of numeros) {
  console.log(numero);
} 
const procurar = Number(readlineSync.question("\nDigite o número que voce deseja encontrar: "));

//verifica se o número existe no set
if (numeros.has(procurar)) {
  console.log(`\nO número ${procurar} foi encontrado!`);
} else {
  console.log(`\nO número ${procurar} não foi encontrado!`);
}