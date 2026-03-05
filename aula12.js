// Variável = um endereço de memória que armazena um valor
let nome = "João"; // armazenar, recuperar e manipular valores durante o código
// camel case: nomeCompletoDoUsuario
const corDePele = "clara"; // valor constante, não pode ser reatribuído

// Caracteres especiais: ç, ã, õ, á, é, í, ó, ú, ^

// Tipos de Dados:
// Number = números inteiros ou decimais
let idade = 30;
let altura = 1.75;

// String = texto, entre aspas
let mensagem = "Olá, mundo! Eu sou o André e tenho 24 anos";

// Boolean = verdadeiro ou falso
let isStudent = false;

// Null = ausência de valor
let endereco = null;
// Undefined = variável declarada, mas sem valor atribuído
let telefone;

// ENTRADA DE VALORES E CONCATENAÇÃO
// Concatenção é a união de dois ou mais elementos, como strings ou variáveis
let nomeCompleto = "Maria" + " " + "Silva"; // resultado: "Maria Silva"

let promptAge = prompt("Quantos anos você tem?"); // entrada de dados do usuário prompt() sempre vai retornar uma string
let age = parseInt(promptAge); // converter string para número inteiro

alert("Olá, " + nome + "! Você tem " + age + " anos."); // exibir mensagem concatenada com variáveis
confirm("Deseja continuar?"); // caixa de diálogo de confirmação, retorna true ou false

// Podemos fazer cálculos com números, utilizando operadores matemáticos
let num1 = 10;
let num2 = 5;
let sum = num1 + num2; // resultado: 15
let difference = num1 - num2; // resultado: 5
let product = num1 * num2;
let quotient = num1 / num2; // resultado: 2

// Condição = requisito, ou parâmetro exigido para que algo aconteça
// SE chover ENTÃO o balde vai encher (se = if)

if (nome == "André") { // se a condiçao for verdadeira, o código dentro das chaves será execut
    alert(nome)
} else { // else = senão
    alert("O nome não é André")
}

// 3 operadores principais:
// OPERADORES DE COMPARAÇÃO: sinais utilizados para comparar valores
let x = 20;
let y = "20";
if (x === y) {
    alert("x é diferente de y");
}
// > maior que
// < menor que
// >= maior ou igual a
// <= menor ou igual a
// == igual a (compara apenas o valor, sem considerar o tipo e sem atribuir valor)
// != diferente de (compara apenas o valor, sem considerar o tipo e sem atribuir valor)
// === estritamente igual a (compara valor e tipo, sem atribuir valor)

// OPERADORES LÓGICOS: e (&&) | ou (||) | não (!)
// o operador && exige que todas as condições sejam atendidas para que algo seja feito
if (idade >= 16 && tituloDeEleitor == true) {
    podeVotar = true
}
// o operador || exige que pelo menos uma das condições sejam true
if (idade >= 18 || acompanhado == true) {
    podeSerAtendido = true
}

// o operador not - ! inverte um valor booleano
if (idade >= 18 || acompanhado == true) {
    podeSerAtendido = true
} else if (!acompanhado) {
    alert("pessoa sem acompanhante")
    podeSerAtendido = false
}

// OPERADORES DE ARITMÉTICOS são sinais matemáticos
// + = adição;
// - = subtração;
// / = divisão;
// * = multiplicação
// ++ = incrementar
// -- = decrementar