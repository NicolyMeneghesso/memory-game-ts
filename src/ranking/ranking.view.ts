import { Ranking } from "./ranking.service.js";

export function renderRanking(container: HTMLElement, ranking: Ranking) {
  const users = ranking.getRanking();

  // Garante sempre 5 posições
  const top5 = Array.from({ length: 5 }, (_, i) => users[i]);

  container.innerHTML = `
    <table class="ranking-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Nome</th>
          <th>Tempo</th>
          <th>Pontos</th>
        </tr>
      </thead>
      <tbody>
        ${top5.map((user, index) => `
          <tr>
            <td>${index + 1}</td>
            <td>${user?.name || "-"}</td>
            <td>${user ? user.bestTime + "s" : "-"}</td>
            <td>${user ? user.bestScore : "-"}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}