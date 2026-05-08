export class Score {
  private points: number = 0;

  constructor(private element: HTMLElement) { }

  add(points: number): void {
    this.points += points;
    this.render();
  }

  remove(points: number): void {
    this.points -= points;

    if (this.points < 0) {
      this.points = 0;
    }

    this.render();
  }

  getScore(): number {
    return this.points;
  }

  // Atualiza o elemento HTML com a pontuação atual
  private render(): void {
    this.element.textContent = this.points.toString();
  }

  reset(): void {
    this.points = 0;
    this.render();
  }
}