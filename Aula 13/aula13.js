// Array (do inglês, variedade) é uma lista de itens.
let nome = "André" // diferente das variáveis que só pode armazenar um valor por variável, embora possa ser qualquer valor.

// O array é uma lista com vários valores
let alunos = ["Murilo", "Maria", "Bruna", "Gabriel", "Matheus", "Luiz"]
// esta variável é do tipo array, ou seja, o tipo da variável que armazena uma lista, é um array.
// Array é uma lista que armazena vários itens;
// esses itens são identificados com índices (posições), que começam em 0.

console.log(alunos) // imprime toda a lista armazenada na variável alunos;
console.log(alunos[2]) // imprime o item da posição 2 da lista de alunos;
// é como se eu estivesse dizendo: console (terminal), me dá o log da lista de alunos, mas eu só quero a posição 2 dessa lista

// push: inserir um valor no final da lista
alunos.push("Felipe") // ei lista de alunos, eu quero dar um push (adicionar um item no final da sua lista), do aluno "Felipe".
// pop: remove o último valor da lista
alunos.pop() // ei lista de alunos, remove o último item da sua lista.
// sort: coloca tudo em ordem alfabética
// length: retorna o tamanho total do array
// unshift: adiciona itens no começo da lista
// shift: remove itens do começo da lista
// A lógica sempre vai ser primeiro: o nome da variável que você está usando para armazenar a lista;
// segundo: a função que você vai usar, ou seja, "." alguma coisa. Como essas ferramentas são funções, precisamos abrir e fechar parênteses;
// terceiro: se necessário, passar um parâmetro, que pode ser o nome do item ou pessoa que vamos adicionar na lista.

// Array Multidimensional = lista dentro de listas
let jogoDaVelha = [];
jogoDaVelha["linha1"] = ["X", "O", "O"];
jogoDaVelha["linha2"] = ["X", "O", "x"];
jogoDaVelha["linha3"] = ["X", "x", "O"];
// a variável jogo da velha é uma lista (vazia). Dentro da lista jogoDaVelha, passando criando listas que na verdade são "Linhas";
// e dentrod e cada linha, tem uma lista armazenando os itens dessa linha. É como se fosse uma tabela com linhas e colunas.


// Switch - o primo engravato do if. Utilizamos em caso de termos uma quantidade definida de opções.
if (idade >= 18) {
  alert("Entrada permitida");

  // aqui nós temos uma variável pedido, que armazena a opção que o prompt está pedindo para o usuário (1, 2 ou 3)
  let pedido = prompt("Opções de entrada:\n 1- Suco de laranja;\n 2- Refrigerante;\n 3- Água com gás")
  // o switch recebe através do seu parâmetro o que o usuário computou e a variável "pedido" salvou
  switch (pedido) {
    // caso o usuário digitou a opção 1 no prompt, então vai aparecer uma mensagem
    case "1":
      alert("Servindo um suco de laranja...");
      break // usamos o break para evitar que o código continue lendo o restante sem necessidade
      case "2":
        alert("Servindo um refrigerante");
        case "3":
          alert("Servindo uma água com gás")
          break
      // usamos o default como valor padrão para quando o valor informado não for nenhum dos esperados
      default:
        alert("Escolha uma opção válida")
        break
  }

} else {
  alert("Entrada proibida")
}

// Estrutura de Repetição = Loops
// while (enquanto) - vai repetir um bloco de código ENQUANTO uma condição for verdadeira
// for = para cada tabela criar 5 linhas;
// when (quando) = quando tal coisa acontece (condição verdadeira), fazer isso..

let senhaDigitada = "";

while (senhaDigitada !== "123") {
    alert("Senha incorreta!")
    senhaDigitada = prompt("Digite a senha do portal")
}

for (let velocidade = 90; velocidade <= 100; velocidade++) {
    console.log("Você está à " + velocidade + "km")
}