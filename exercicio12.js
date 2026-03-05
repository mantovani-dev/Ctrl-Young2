// EXERCÍCIO:
// Sisteminha de Porteiro de Bar no JavaScript.
// Vai pedir seu nome e sua idade;
// Mostrar na tela nome e idade;
// Validação: se a idade for maior ou igual a 18, então o porteiro tem que
// mostrar uma mensagem: "entrada permitida"
// Se a idade for menor que 18, então o porteiro mostra a mensagem "entrada
// proibida"

// Começamos definindo duas variáveis: nome e idade,
// usamos o prompt para que o sistema interaja com o usuário, pedindo um dado, e guardamos na nossa variável o dado recebido
let nome = prompt("Qual é o seu nome?")
let idade = parseInt(prompt("Qual é a sua idade?")) // a função parseInt() converte qualquer valor que passarmos dentro do seu parênteses para um número inteiro
// o prompt() sempre retorna um dado do tipo "string". Mas como idade é um campo numérico, convertemos para o tipo number.

// o alert é uma caixa de diálogo que abre na tela também. Aqui concatenamos texto com dados (variáveis).
alert("Seja bem vindo, " + nome + "!" + "\nVocê tem " + idade + " anos.")

// nossa estrutura condicional, com variável, operador de comparação (>= : maior ou igual) e com SENÃO (else)
if (idade >= 18) {
  alert("Entrada permitida")
} else {
  alert("Entrada proibida")
}

// Em linguagem simples:
// SE (variável idade for maior ou igual a 18) ENTÃO mostre uma mensagem dizendo "Entrada Permitida"
// SENÂO mostre uma mensagem dizendo "Entrada proibida"