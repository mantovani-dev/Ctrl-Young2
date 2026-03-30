let personagens = [];

function adicionarPersonagem() {
  if (personagens.length >= 2) {
    alert("⚠️ Já existem 2 personagens na arena!");
    return;
  }

  let texto = document.getElementById("entrada").value;

  let personagem = {
    nome: extrair(texto, "Nome:"),
    classe: extrair(texto, "Classe:"),
    forca: parseInt(extrair(texto, "Força:")) || 0,
    agilidade: parseInt(extrair(texto, "Agilidade:")) || 0,
    magia: parseInt(extrair(texto, "Magia:")) || 0,
    defesa: parseInt(extrair(texto, "Defesa:")) || 0
  };

  personagens.push(personagem);
  atualizarTela();

  document.getElementById("entrada").value = "";
}

function atualizarTela() {
  let p1 = document.getElementById("p1");
  let p2 = document.getElementById("p2");

  p1.innerHTML = personagens[0] ? montarCard(personagens[0]) : "Aguardando...";
  p2.innerHTML = personagens[1] ? montarCard(personagens[1]) : "Aguardando...";

  p1.classList.remove("vazio");
  p2.classList.remove("vazio");
}

function montarCard(p) {
  return `
    <strong>${p.nome}</strong><br>
    (${p.classe})<br><br>
    ⚔️ ${p.forca} | ⚡ ${p.agilidade}<br>
    🔮 ${p.magia} | 🛡️ ${p.defesa}
  `;
}

function extrair(texto, campo) {
  let inicio = texto.indexOf(campo);
  if (inicio === -1) return "";

  let parte = texto.substring(inicio + campo.length);
  let fim = parte.indexOf("\n");

  return (fim !== -1 ? parte.substring(0, fim) : parte).trim();
}

function lutar() {
  if (personagens.length < 2) {
    alert("⚠️ Precisa de 2 personagens!");
    return;
  }

  let p1 = personagens[0];
  let p2 = personagens[1];

  let poder1 = calcularPoder(p1);
  let poder2 = calcularPoder(p2);

  let resultado = document.getElementById("resultado");

  if (poder1 > poder2) {
    resultado.innerHTML = `🏆 ${p1.nome} wins!`;
  } else if (poder2 > poder1) {
    resultado.innerHTML = `🏆 ${p2.nome} wins!`;
  } else {
    resultado.innerHTML = "⚖️ Empate!";
  }
}

function calcularPoder(p) {
  return p.forca * 2 +
         p.agilidade * 1.5 +
         p.magia * 2 +
         p.defesa;
}

function resetar() {
  personagens = [];
  document.getElementById("p1").innerHTML = "Aguardando...";
  document.getElementById("p2").innerHTML = "Aguardando...";
  document.getElementById("resultado").innerHTML = "";
}