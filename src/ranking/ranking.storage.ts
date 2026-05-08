import { Ranking } from "./ranking.service.js";

const STORAGE_KEY = "ranking";

// Salva o ranking no localStorage
export function saveRanking(ranking: Ranking) {
  // Converte o Map → array → JSON string
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ranking.toJSON()));
}

// Carrega o ranking do localStorage
export function loadRanking(): Ranking {
  const ranking = new Ranking();

  // Busca dados salvos
  const data = localStorage.getItem(STORAGE_KEY);

  // Se não tiver nada salvo, retorna vazio
  if (!data) return ranking;

  // Converte string JSON → objeto JS
  const parsed = JSON.parse(data);

  // Reconstrói o Map dentro da classe
  ranking.fromJSON(parsed);

  return ranking;
}