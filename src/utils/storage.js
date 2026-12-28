const SCORES_KEY = "hangman.scores";

export function loadScores() {
  try {
    const records = JSON.parse(localStorage.getItem(SCORES_KEY));
    return Array.isArray(records) ? records : [];
  } catch {
    return [];
  }
}

export function saveScore(record) {
  localStorage.setItem(SCORES_KEY, JSON.stringify([...loadScores(), record]));
}
