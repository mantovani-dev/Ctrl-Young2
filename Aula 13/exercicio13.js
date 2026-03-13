// Criar um script que peça ao usuário pra inserir itens em uma mochila
// A mochila só suporta 3 itens
// usar o while (enquanto) - vai repetir um bloco de código ENQUANTO uma condição for verdadeira
// usar array para guardar os nomes
// no final mostrar os itens da mochila usando o alert

// ALGUMAS DICAS
let mochila = [] // você pode usar uma variável chamada mochila, e guardar uma lista vazia dentro da variável (já que a mochila vai começar sem nenhum item)
let limite = 3 // você pode guardar o valor limite dentro de uma variável para usá-lo de forma dinâmica (não é necessário, mas é muito útil)

// EXEMPLO QUE NÃO SERÁ USADO NA ATIVIDADE
if (mochila.length < limite || mochila.length > limite) {
    alert("A mochila precisa ter " + limite + " itens. Sua mochila tem " + mochila.length + " itens")
}
// essa estrutura está verificando se o comprimento (length) da lista mochilas é menor OU (||) maior do que o limite;
// se for, então exibe uma mensagem dizendo que a mochila precisa ter tantos itens. E mostra o comprimento atual da sua mochila

// você também pode  pedir para o usuário adicionar item na mochila ENQUANTO os itens da mochila não forem = limite.
let itemAdicionado = prompt("Qual item deseja guardar")
mochila.push(itemAdicionado) // pra adicionar algo no array, você pode usar este comando