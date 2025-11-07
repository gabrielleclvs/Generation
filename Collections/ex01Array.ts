import readlineSync = require("readline-sync");

const cores: string[] = [];

for (let i = 1; i <= 5; i++) {
    const cor: string = readlineSync.question(`Digite a cor ${i}: `);
    cores.push(cor); //adiciona a cor digitada
}
console.log("Listar todas as cores: ");
for (let cor of cores) {
    console.log(cor);
}

cores.sort(); 

console.log("\nOrdenar as cores:");
for (let cor of cores) {
    console.log(cor);
}
