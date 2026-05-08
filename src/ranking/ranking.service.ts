import { GameResult, UserRanking } from "./ranking.model.js";

export class Ranking {
  private users: Map<string, UserRanking> = new Map();

  //Adiciona um novo resultado de jogo para um usuário
  addGame(name: string, time: number, score: number): void {
    // Busca usuário existente
    const user = this.users.get(name);

    // Cria objeto do jogo atual
    const newGame: GameResult = {
      date: new Date(), // data atual do jogo
      time,
      score
    };

    // Se o usuário ainda não existe → cria novo
    if (!user) {
      this.users.set(name, {
        name,
        bestTime: time,     // primeiro tempo já é o melhor
        bestScore: score,   // primeira pontuação já é a melhor
        lastGames: [newGame] // inicia lista de jogos
      });
      return;
    }

    // Atualiza melhor tempo (quanto MENOR, melhor)
    if (time < user.bestTime) {
      user.bestTime = time;
    }

    // Atualiza maior pontuação (quanto MAIOR, melhor)
    if (score > user.bestScore) {
      user.bestScore = score;
    }

    // Adiciona o jogo mais recente no início da lista
    user.lastGames.unshift(newGame);

    // Mantém apenas os últimos 5 jogos
    user.lastGames = user.lastGames.slice(0, 5);
  }

  // Retorna o ranking ordenado
   //Critério: 1º maior pontuação ou 2º menor tempo
  getRanking(): UserRanking[] {
    return Array.from(this.users.values()).sort((a, b) => {
      // Ordena por pontuação (desc)
      if (b.bestScore !== a.bestScore) {
        return b.bestScore - a.bestScore;
      }

      // Se empatar → ordena por tempo (asc)
      return a.bestTime - b.bestTime;
    });
  }

  // Converte o Map em estrutura serializável (JSON)
   // Map não é diretamente suportado pelo JSON
  toJSON() {
    return Array.from(this.users.entries());
  }

  // Reconstrói o Map a partir do JSON salvo
  fromJSON(data: [string, UserRanking][]) {
    this.users = new Map(
      data.map(([name, user]) => [
        name,
        {
          ...user,

          // IMPORTANTE:
          // Quando salvamos no localStorage, Date vira string.
          // Aqui convertemos de volta para Date.
          lastGames: user.lastGames.map(game => ({
            ...game,
            date: new Date(game.date)
          }))
        }
      ])
    );
  }
}