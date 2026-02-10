import leia from "readline-sync";
import Artesanato from "./src/model/Artesanato";
import ProdutoController from "./src/controller/ProdutoController";
import Papelaria from "./src/model/Papelaria";

if (process.platform === "win32") {
    require("child_process").execSync("chcp 65001");
}

export default function main() {

    const controller = new ProdutoController();
    const categorias = ["Artesanato", "materialaria"];
    let opcao: number;

    gerarECadastrarProdutos(controller);


    while (true) {
        process.stdout.write('\x1Bc');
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
            sobre();
            
            process.exit(0);
        }
        switch (opcao) {
            case 1: {
                console.log("LISTAGEM DE PRODUTOS");
                controller.listarTodos();
                keyPress(); break;
            }
            case 2: {
                console.log("\nBUSCAR POR ID\n");
                const id = leia.questionInt("Digite o ID do produto a ser buscado: > ")
                const produto = controller.buscarPorId(id);
                if (produto) {
                    produto.visualizar()
                } else {
                    console.log(` \n \n Não foi encontrado nenhum Produto com ID ${id}`)
                }

                keyPress(); break;
            }
            case 3: {
                console.log("\nCADASTRO PRODUTO\n");
                const nome = leia.question("Digite o nome do produto: > ");
                const preco = leia.questionFloat("Digite o preço do produto: > ");
                const categoria = leia.keyInSelect(categorias, "Qual o tipo de produto: >", { cancel: false }) + 1;
                switch (categoria) {
                    case 1:
                        const material = leia.question("Qual é o material do artesanato: > ");
                        controller.cadastrar(new Artesanato(controller.gerarID(), nome, preco, material))
                        break;

                    case 2:
                        const composicao = leia.question("Qual a composicao do material : > ");
                        controller.cadastrar(new Papelaria(controller.gerarID(), nome, preco, composicao));
                        break;
                }



                keyPress(); break;
            }
            case 4: {
                console.log("\nATUALIZA PRODUTO\n");

                const id = leia.questionInt("Digite o ID do produto a ser Atualizado: > ")
                const produto = controller.buscarPorId(id);
                if (produto) {
                    produto.visualizar();

                    const nome = leia.question("Digite o nome do produto para atualizar ou Digite Enter para manter: > ", { defaultInput: produto.nome });
                    const preco = leia.questionFloat("Digite o preço do produto para atualizar ou Digite Enter para manter: > ", { defaultInput: `${produto.preco}` });
                    const categoria = leia.keyInSelect([...categorias, "Manter"], "Deseja atualizar a categoria: >", { cancel: false }) + 1;
                    switch (categoria) {
                        case 1:
                            const material = leia.question("Qual é o material do Artesanato para atualizar ou Digite Enter para manter: > ", { defaultInput: (produto as Artesanato).material });
                            controller.atualizar(new Artesanato(produto.id, nome, preco, material))
                            break;

                        case 2:
                            const composicao = leia.question("Digite a composicao do papel para atualizar ou Digite Enter para manter: > ", { defaultInput: (produto as Papelaria).composicao })
                            controller.atualizar(new Papelaria(produto.id, nome, preco, composicao));
                            break;
                        case 3: controller.atualizar(produto.tipo === 1 ? new Artesanato(produto.id, nome, preco, (produto as Artesanato).material) : new Papelaria(produto.id, nome, preco, (produto as Papelaria).composicao));
                    }


                } else {
                    console.log(` \n \n Não foi encontrado nenhum Produto com ID ${id}`)
                }




                keyPress(); break;
            }
            case 5: {
                console.log("\n****  EXCLUI PRODUTO ****\n");
                const id = leia.questionInt("Digite o ID do produto a ser deletado: > ")
                const produto = controller.buscarPorId(id);
                if (produto) {
                    controller.deletar(produto.id);
                } else {
                    console.log(` \n \n Não foi encontrado nenhum Produto com ID ${id}`)
                }


                keyPress(); break;
            }

            default: {
                console.log(" Opção inválida. Tente novamente....");
                keyPress(); break;
            }
        }
    }

}

 function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    leia.prompt();
}

function gerarECadastrarProdutos(controller: ProdutoController): void {
    // Itens de Artesanato
    controller.cadastrar(new Artesanato(controller.gerarID(), "Bolsa", 10, "Corda"));
    controller.cadastrar(new Artesanato(controller.gerarID(), "Vaso de Cerâmica", 45.90, "Argila"));
    controller.cadastrar(new Artesanato(controller.gerarID(), "Colar de Miçangas", 25.00, "Vidro e Nylon"));
    controller.cadastrar(new Artesanato(controller.gerarID(), "Cesto Organizador", 80.00, "Palha de Milho"));

    // Itens de Papelaria
    controller.cadastrar(new Papelaria(controller.gerarID(), "Folha A4", 3500.45, "Papel reciclado"));
    controller.cadastrar(new Papelaria(controller.gerarID(), "Caderno Universitário", 22.50, "Capa Dura"));
    controller.cadastrar(new Papelaria(controller.gerarID(), "Caneta Nanquim", 15.00, "Tinta Pigmentada"));
    controller.cadastrar(new Papelaria(controller.gerarID(), "Agenda 2026", 45.00, "Couro Sintético"));
}

function sobre(): void {
    console.log("\n*******************************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("Carlos Brenno da Cunha Teixeira - brennobelmont@gmail.com");
    console.log("github.com/onnerb13");
    console.log("*********************************************************");
}
main();