import { Stack } from "./Stack";
import leia = require('readline-sync');

const pilha = new Stack <String>();
let opcao: number;

do {
    console.log("**************************************************************************");
    console.log("                                  MENU");
    console.log("**************************************************************************");
    console.log("                   1 - Adicionar um novo livro na pilha");
    console.log("                   2 - Listar todos os livros");
    console.log("                   3 - Retirar um livro da pilha");
    console.log("                   0 - Sair");
    console.log("**************************************************************************");

    opcao = Number(leia.question("\nEntre com a opçao desejada: "));

    switch(opcao){
        case 1:
            const livro= leia.question("Digite o nome do livro: ")
            pilha.push(livro)
            console.log("\nPilha:");
            pilha.printStack();
            console.log("\nLivro adicionado!");
            break;
        case 2:
             if (pilha.isEmpty()) {
                console.log("\nA pilha esta vazia!");
            } else {
                console.log("\nLista de Livros na Pilha:");
                pilha.printStack();
            }
            break;
        case 3:
            if (pilha.isEmpty()) {
                console.log("\nA Pilha esta vazia!");
            } else {
                pilha.pop();
                console.log("\nPilha:");
                pilha.printStack();
                console.log("\nUm Livro foi retirado da pilha!");
            }
            break;
        case 0:
            console.log("\nPrograma Finalizado!");
            break;
        default:
            console.log("\nOpção inválida! Tente novamente.");
            break;
    
    }

}while (opcao !== 0);