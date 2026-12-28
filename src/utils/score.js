export const MAX_WRONG = 6;

// 10 points per position revealed by letter guesses.
// Winning adds 10 points per unused life.
// Solving with the whole word adds 20 points per still-hidden position.
export function calculateScore({ word, lettersUsed, wrong, won, solvedByWord }) {
  const revealed = [...word].filter((c) => lettersUsed.includes(c)).length;
  let score = revealed * 10;
  if (won) score += (MAX_WRONG - wrong) * 10;
  if (solvedByWord) score += (word.length - revealed) * 20;
  return score;
}
