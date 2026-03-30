// FUNÇÕES - agrupar um conjunto de código com um objetivo definido.
// veja como agrupamos o exercício da última aula em uma função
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

function nomeDaFuncao(parametro) {
    // o que vai ser executado nesta tarefa
}

// EXEMPLO - parâmetro é o dado necessário para que a função funcione
let largura = parseInt(prompt("Digite a largura do retângulo"));
let comprimento = parseInt(prompt("Digite o comprimento do retângulo"));

function areaDoRetangulo (largura, comprimento) {
    let area = largura * comprimento;
    console.log(area);
}
console.log(areaDoRetangulo(largura, comprimento))

// Criar função para calcular a área do Quadrado : lado * lado
let lado = parseInt(prompt("Digite o valor do lado do quadrado"));

function areaDoQuadrado (lado) {
    let area = lado**2
    return area;
}

// EVENTOS - são as ações que o usuário executa no navegador. Através desses eventos o javascript captura alguns comportamentos do usuário,
// e interações que ele faz com a tela. Veja a sintaxe abaixo:
<element event='some JavaScript'></element>
// o <element> é o elemento html onde queremos capturar a interação do usuário;
// o event, é o tipo de interação que ele teve (clique, passar mouse sobre, botão pressionado, etc);
// o que "event" recebe depois do símbolo de igual, é a função ou código javascript que vai executar quando esta interação acontecer.


// para saber mais sobre eventos, você pode visitar este site: https://www.w3schools.com/js/js_events.asp