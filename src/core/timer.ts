export class Timer {
  private seconds: number = 0;
  private intervalId: number | null = null; // controle do setInterval
  private running: boolean = false;

  constructor(private element: HTMLElement) { }

  start(): void {
    // Se já estiver rodando, não faz nada
    if (this.running) return;

    // Marca como ativo
    this.running = true;

    // Cria um intervalo que roda a cada 1 segundo  
    this.intervalId = window.setInterval(() => {
      this.seconds++;
      this.render(); // Atualiza o valor na tela
    }, 1000);
  }

  stop(): void {
    // Se já estiver parado, não faz nada
    if (!this.running) return;

    // Cancela o intervalo usando o ID salvo
    clearInterval(this.intervalId!);
    this.intervalId = null; // Limpa o ID
    this.running = false; // Marca como parado
  }

  reset(): void {
    this.stop();
    this.seconds = 0;
    this.render();
  }

  // Retorna se o cronômetro está rodando
  isRunning(): boolean {
    return this.running;
  }

  getTime(): number {
    return this.seconds;
  }

  // Formata tempo (mm:ss)
  getFormattedTime(): string {
    const minutes = Math.floor(this.seconds / 60);
    const seconds = this.seconds % 60;

    return `${String(minutes)
      .padStart(2, "0")}:${String(seconds)
      .padStart(2, "0")}`;
  }
  
  // Atualiza a UI (DOM)
  private render(): void {
    this.element.textContent = this.getFormattedTime();
  }
}