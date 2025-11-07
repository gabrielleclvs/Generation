import readlineSync = require("readline-sync");

const numeros: Set<number> = new Set<number>();
const digitados: number[] = [];

while (digitados.length < 10) { //10 números inteiros n repetidos
  const valor = Number(readlineSync.question(`Digite um numero inteiro: `));

digitados.push(valor); // guarda o número digitado
numeros.add(valor);    // adiciona ao Set (repetidos ignorados)
 
}
console.log("\nSet");
for (let numero of digitados) {
  console.log(numero);
}

console.log("\nListar dados do Set:");
for (let numero of numeros) {
  console.log(numero);
}