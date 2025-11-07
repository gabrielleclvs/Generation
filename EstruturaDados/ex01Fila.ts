import { Queue } from "./Queue"; // Importa a classe criada
import leia = require('readline-sync');

const fila = new Queue<string>(); 
let opcao: number;

do {
    console.log("**************************************************************************");
    console.log("                                    MENU");
    console.log("**************************************************************************");
    console.log("                     1 - Adicionar cliente na Fila");
    console.log("                     2 - Listar todos os Clientes");
    console.log("                     3 - Retirar cliente da Fila");
    console.log("                     0 - Sair");
    console.log("**************************************************************************");

    opcao = Number(leia.question("\nEntre com a opçao desejada: "));

    switch (opcao) {
        case 1:
            const nome = leia.question("Digite o nome do Cliente: ");
            fila.enqueue(nome);
            console.log(`\nCliente "${nome}" adicionado a fila!`);
            break;

        case 2:
            if (fila.isEmpty()) {
                console.log("\nA fila esta vazia!");
            } else {
                console.log("\nLista de clientes na fila:");
                fila.printQueue();
            }
            break;

        case 3:
            if (fila.isEmpty()) {
                console.log("\nA fila esta vazia!");
            } else {
                const chamado = fila.dequeue(); 
                console.log(`\nCliente chamado: ${chamado}`);
                console.log("\nFila atual:");
                fila.printQueue();
            }
            break;

        case 0:
            console.log("\nPrograma finalizado!");
            break;

        default:
            console.log("\nOpçao invalida! Tente novamente.");
            break;
    }

} while (opcao !== 0);