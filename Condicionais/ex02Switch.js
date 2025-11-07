const leia = require('readline-sync');

let  nome, codigo, salario;

nome= leia.question("Nome do colaborador: ")
codigo= leia.questionInt("Cargo (1 a 6): ")
salario = leia.questionFloat("Salario: ")

let cargo= "";
let reajuste= 0;

switch (codigo){

    case 1:
        cargo = "Gerente"
        reajuste= 0.10;
    break;

    case 2:
        cargo= "Vendedor"
        reajuste= 0.07;
        break;
    
    case 3:
        cargo= "Supervisor"
        reajuste= 0.09;
        break;

    case 4:
        cargo= "Motorista"
        reajuste= 0.06;
        break;

    case 5:
        cargo= "Estoquista"
        reajuste= 0.05;
        break;

    case 6:
        cargo= "Tecnico de TI"
        reajuste= 0.08;
        break; 
    
    default:
    console.log("Código inválido!");
    throw new Error("Encerrando programa.");
}

const novoSalario= salario + (reajuste*salario)

console.log(`\nNome do colaborador: ${nome}`);
console.log(`Cargo: ${cargo}`);
console.log(`Novo salário: R$ ${novoSalario.toFixed(2)}`);
