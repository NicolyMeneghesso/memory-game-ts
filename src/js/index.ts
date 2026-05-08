import { cards } from "../cards/card.js"
import { Game } from "../game/game.js"
import { Timer } from "../core/timer.js"
import { Score } from "../core/score.js"
import { loadRanking, saveRanking } from "../ranking/ranking.storage.js"
import { renderRanking } from "../ranking/ranking.view.js"

// Pega nome do jogador
function getPlayerName(): string {
  const input = document.getElementById("player-name") as HTMLInputElement;

  return input?.value.trim() || "Player";
}

// Elemento onde o jogo será renderizado
const gameDOM = document.querySelector('[data-game]') as HTMLElement;
const timerElement = document.getElementById("timer")!
const scoreElement = document.getElementById("score")!

// Instâncias principais
const timer = new Timer(timerElement)
const score = new Score(scoreElement)
const ranking = loadRanking();

// Função para atualizar o ranking na tela
function updateRankingView() {
  const container = document.getElementById("ranking");

  if (!container) return;

  renderRanking(container, ranking);
}

// Modal de vitória + integração com ranking
function showWinModal(time: string, score: number) {
  const timeEl = document.getElementById("final-time")!;
  const scoreEl = document.getElementById("final-score")!;

  timeEl.textContent = time;
  scoreEl.textContent = score.toString();

  // Salva resultado no ranking
  ranking.addGame(getPlayerName(), timer.getTime(), score);
  saveRanking(ranking);

  // Atualiza ranking na tela
  updateRankingView();

  const modal = new (window as any).bootstrap.Modal(
    document.getElementById("winModal")
  );

  modal.show();
}

// GAME
const game = new Game(
    gameDOM,
    cards,
    timer,
    score,
    () => {
    showWinModal(timer.getFormattedTime(), score.getScore());
  }
)

// EVENTOS

const modalElement = document.getElementById("winModal")!;

modalElement.addEventListener("hidden.bs.modal", () => {
  timer.reset();
  score.reset();
  game.init();

  btnStart.textContent = "Iniciar";
});

// Botão iniciar / pausar
const btnStart = document.getElementById("btn-start")!;

btnStart.addEventListener("click", () => {

  // Se estiver rodando → pausa
  if (timer.isRunning()) {
    timer.stop(); // pausa o tempo
    btnStart.textContent = "Continuar";
  } 
  
  // Se estiver parado → inicia ou continua
  else {
    timer.start();
    btnStart.textContent = "Pausar";
  }
});

// Botão reiniciar
const btnRestart = document.getElementById("btn-restart")!;

btnRestart.addEventListener("click", () => {

  // Reseta tempo e pontuação
  timer.reset();
  score.reset();

  // Recria o jogo (cartas novas)
  game.init();

  // Volta botão ao estado inicial
  btnStart.textContent = "Iniciar";
});

// Inicializa o tabuleiro (mas NÃO inicia o timer)
// Renderiza jogo
game.init();

// Renderiza ranking salvo
updateRankingView();