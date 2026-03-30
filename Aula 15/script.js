function salvar() {
    let nome = document.getElementById("nome").value;
    let classe = document.getElementById("classe").value;
    let forca = document.getElementById("forca").value;
    let agilidade = document.getElementById("agilidade").value;
    let magia = document.getElementById("magia").value;
    let defesa = document.getElementById("defesa").value;
    let bio = document.getElementById("bio").value;

    let resultado = document.getElementById("resultado");

    resultado.innerHTML =
    "Personagem criado:<br>" +
    "Nome: " + nome + "<br>" +
    "Classe: " + classe + "<br>" +
    "Força: " + forca + "<br>" +
    "Agilidade: " + agilidade + "<br>" +
    "Magia: " + magia + "<br>" +
    "Defesa: " + defesa + "<br><br>" +
    "📖 História: " + bio;
}