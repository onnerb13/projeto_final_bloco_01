import leia from "readline-sync"
while (true) {

    console.log("*****************************************************");
    console.log("                Armarim do carlinhos                 ");
    console.log("*****************************************************");
    console.log("                                                     ");
    console.log("            1 - Listar todos os produtos             ");
    console.log("            2 - Listar produto pelo ID               ");
    console.log("            3 - Cadastrar Produto                    ");
    console.log("            4 - Atualizar Produto                    ");
    console.log("            5 - Deletar Produto                      ");
    console.log("            0 - Sair                                 ");
    console.log("                                                     ");
    console.log("*****************************************************");
    const opcao: number = leia.questionInt("Entre com a opcao desejada: ");

    if (opcao === 0) {
        console.log("\nMuito obrigado por utilizar nosso armarim, volte sempre !!!");
        sobre();
        process.exit(0);
    }

    switch (opcao) {
        case 1:
            
            break;

        case 2:
                
            break;

        case 3:
                
            break;

        case 4:
               
            break;

        case 5:
                
            break;
                
        default:
            console.log("\nOpção Inválida!\n");
    }
}




function sobre(): void {
    console.log("\n*******************************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("Carlos Brenno da Cunha Teixeira - brennobelmont@gmail.com");
    console.log("github.com/onnerb13");
    console.log("*********************************************************");
}