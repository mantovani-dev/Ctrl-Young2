// Criar um script que peça ao usuário pra inserir itens em uma mochila
// A mochila só suporta 3 itens
// usar o while (enquanto) - vai repetir um bloco de código ENQUANTO uma condição for verdadeira
// usar array para guardar os nomes
// no final mostrar os itens da mochila usando o alert

function mochilaItens(mochila, limite) {
    let mochila = [];
    let limite = 3;

    while (mochila.length < limite) {
        let item = prompt("Qual item deseja guardar?");

        mochila.push(item)
        alert("Item adicionado com sucesso! Você adicionou " + item + " na mochila.")
    }

    alert("Mochila cheia! Você tem: " + mochila.join(", ") + " na sua mochila.")
}

mochilaItens();