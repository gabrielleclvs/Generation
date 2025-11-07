const leia = require('readline-sync');

let primeiro = leia.questionInt("Digite o primeiro número do intervalo: ");
let segundo = leia.questionInt("Digite o último número do intervalo: ");

if(primeiro < segundo){
    console.log(`\nNo intervalo entre ${primeiro} e ${segundo}: `)

for (let num= primeiro; num <= segundo; num++){
    // verifica se o número é múltiplo de 3 e 5
        if (num % 3 === 0 && num % 5 === 0) {
            console.log(`${num} é múltiplo de 3 e 5`);
        }
}

} else {
    // Intervalo inválido
    console.log("Intervalo inválido!");
}
