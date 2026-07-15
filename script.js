const celulas = document.querySelectorAll(".celula");

let vezDoX = true;

// Todas as combinações vencedoras
const combinacoes = [
  [0, 1, 2], // linha 1
  [3, 4, 5], // linha 2
  [6, 7, 8], // linha 3
  [0, 3, 6], // coluna 1
  [1, 4, 7], // coluna 2
  [2, 5, 8], // coluna 3
  [0, 4, 8], // diagonal principal
  [2, 4, 6]  // diagonal secundária
];

document
  .getElementById("botaoReiniciar")
  .addEventListener("click", iniciarJogo);

function iniciarJogo() {
  vezDoX = true;

  celulas.forEach(celula => {
    celula.textContent = "";
    celula.addEventListener("click", tratarClique, { once: true });
  });
}

function tratarClique(evento) {
  evento.target.textContent = vezDoX ? "X" : "O";

  if (verificarVencedor()) {
    alert((vezDoX ? "X" : "O") + " venceu!");
    return;
  }

  vezDoX = !vezDoX;
}

function verificarVencedor() {
  for (let combinacao of combinacoes) {

    const a = celulas[combinacao[0]].textContent;
    const b = celulas[combinacao[1]].textContent;
    const c = celulas[combinacao[2]].textContent;

    if (a !== "" && a === b && b === c) {
      return true;
    }
  }

  return false;
}

iniciarJogo();
