import { Card } from "../cards/card.js"
import { Timer } from "../core/timer.js";
import { Score } from "../core/score.js";

export class Game {

  // Guarda a carta clicada
  private firstCard: HTMLDivElement | null = null;
  private secondCard: HTMLDivElement | null = null;

  // Cria propriedades na classe a partir dos parâmetros do construtor e Recebe valores do index.ts
  constructor(
    private gameDOM: HTMLElement,
    private cards: Card[],
    private timer: Timer,
    private score: Score,
    private onGameOver?: () => void
  ) { }

  // Inicializa o jogo (renderiza cartas)
  init() {
    this.firstCard = null;
    this.secondCard = null;

    // Converte Array → HTML String e renderiza
    this.gameDOM.innerHTML = `
      ${this.cards.map((card => `
          <div class="card" data-card-id="${card.id}">
            <div class="card-inner">
              <img 
                src="img/${card.img}" 
                alt="${card.description}" 
                class="card-front"
              >

              <img 
                src="img/back.png" 
                alt="Card Back" 
                class="card-back"
              >
            </div>
          </div>
      `)).join('')}
    `
    this.addListeners()
  }

  // Adiciona eventos de clique
  addListeners() {
    Array.from(this.gameDOM.querySelectorAll('[data-card-id]'))
      .forEach((card) => {
        card.addEventListener('click', e => {

          // Bloqueia jogo pausado
          // isRunning() É um método público da classe Timer que retorna um booleano indicando se o timer está rodando ou não.
          if (!this.timer.isRunning()) return;

          const current = e.currentTarget as HTMLDivElement;

          // Evita clicar na mesma carta ou já virada
          if (
            this.firstCard === e.currentTarget ||
            this.secondCard === e.currentTarget ||
            current.classList.contains('show')
          ) return

          // Primeira carta
          if (!this.firstCard) {
            this.firstCard = current
            this.firstCard.classList.add('show')
          }

          // Segunda carta
          else if (!this.secondCard) {
            this.secondCard = current
            this.secondCard.classList.add('show')

            const id1 = this.firstCard.getAttribute('data-card-id')
            const id2 = this.secondCard.getAttribute('data-card-id')

            // Acerto
            if (id1 === id2) {
              this.score.add(10)

              this.firstCard.classList.add('matched')
              this.secondCard.classList.add('matched')

              this.setCorrectCards()
              this.checkGameOver()
            }
            // Erro
            else {
              this.score.remove(2)
              setTimeout(this.resetCards.bind(this), 1000) // espera 1 segundo e executa resetCards()
            }
          }
        })
      })
  }

  // Desvira cartas erradas
  resetCards() {
    this.firstCard?.classList.remove('show')
    this.secondCard?.classList.remove('show')

    this.firstCard = null
    this.secondCard = null
  }

  // Limpa seleção após acerto
  setCorrectCards() {
    this.firstCard = null
    this.secondCard = null
  }

  // Verifica fim de jogo
  checkGameOver(): void {
    const matchedCards = this.gameDOM.querySelectorAll('.matched');

    if (matchedCards.length === this.cards.length) {
      this.timer.stop();

      this.onGameOver?.(); // chama callback se existir
    }
  }
}

// this --> o jogo