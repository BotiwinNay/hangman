import { useState } from "react";
import { generate } from "random-words";
import { useAuth } from "../context/AuthContext.jsx";
import useHint from "../useHint.js";
import { calculateScore, MAX_WRONG } from "../utils/score.js";
import { loadScores, saveScore } from "../utils/storage.js";
import GuessForm from "./GuessForm.jsx";
import HangmanCanvas from "./HangmanCanvas.jsx";
import ScoreTable from "./ScoreTable.jsx";

export default function Hangman({ onNewRound }) {
  const { username, logout } = useAuth();
  const [word] = useState(() =>
    generate({ minLength: 5, maxLength: 8 }).toLowerCase(),
  );
  const { status, hint, playWithoutHint } = useHint(word);

  const [used, setUsed] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [result, setResult] = useState(null); // null | "win" | "lose"
  const [history, setHistory] = useState([]);

  // Called once for every accepted guess.
  const applyGuess = ({ isCorrect, nextUsed, solvedByWord }) => {
    const nextAttempts = attempts + 1;
    const nextWrong = isCorrect ? wrong : wrong + 1;
    const won = solvedByWord || [...word].every((c) => nextUsed.includes(c));
    const lost = nextWrong >= MAX_WRONG;

    setUsed(nextUsed);
    setAttempts(nextAttempts);
    setWrong(nextWrong);

    if (!won && !lost) return;

    // Saved here in the event handler (not in an effect), so each round
    // produces exactly one record.
    const score = calculateScore({
      word,
      lettersUsed: nextUsed,
      wrong: nextWrong,
      won,
      solvedByWord,
    });
    saveScore({
      username,
      word,
      score,
      attempts: nextAttempts,
      wrong: nextWrong,
    });
    setHistory(loadScores());
    setResult(won ? "win" : "lose");
  };

  // Each handler returns true if the guess was accepted.
  const guessLetter = (input) => {
    const letter = input.trim().toLowerCase();
    if (result || !/^[a-z]$/.test(letter) || used.includes(letter)) return false;

    applyGuess({
      isCorrect: word.includes(letter),
      nextUsed: [...used, letter],
      solvedByWord: false,
    });
    return true;
  };

  const guessWord = (input) => {
    const guess = input.trim().toLowerCase();
    if (result || !/^[a-z]+$/.test(guess)) return false;

    const isCorrect = guess === word;
    applyGuess({ isCorrect, nextUsed: used, solvedByWord: isCorrect });
    return true;
  };

  const logoutButton = (
    <div className="logout">
      <button type="button" onClick={logout}>
        Logout
      </button>
    </div>
  );

  if (status === "loading")
    return (
      <main>
        <h3>Loading...</h3>
        {logoutButton}
      </main>
    );

  if (status === "error")
    return (
      <main>
        <h3>Sorry, we could not get a dictionary definition for this word.</h3>
        <div className="actions">
          <button type="button" onClick={onNewRound}>
            Try another word
          </button>
          <button type="button" onClick={playWithoutHint}>
            Play without a hint
          </button>
        </div>
        {logoutButton}
      </main>
    );

  return (
    <main>
      <div className="top">
        <HangmanCanvas wrongGuesses={wrong} />
        <p className="hint">Hint: {hint || "No hint for this round."}</p>
      </div>
      <hr />

      <div className="board">
        <span>Word</span>
        <div className="letters">
          {[...word].map((char, i) => (
            <span className="box" key={i}>
              {used.includes(char) ? char : ""}
            </span>
          ))}
        </div>

        <GuessForm
          label="Guess Character"
          onGuess={guessLetter}
          disabled={result !== null}
          maxLength={1}
          className="char-input"
        />
        <GuessForm
          label="Guess Word"
          onGuess={guessWord}
          disabled={result !== null}
          className="word-input"
        />

        <span>Used</span>
        <span>{used.join(", ")}</span>
      </div>
      {logoutButton}
      <hr />

      {result && (
        <section>
          <div className="result">
            <h1 className={result}>
              {result === "win" ? "You Win" : "You Lose"}
            </h1>
            {result === "lose" && (
              <p>
                The word was <strong>{word}</strong>
              </p>
            )}
            <button type="button" className="play-again" onClick={onNewRound}>
              Play Again
            </button>
          </div>
          <ScoreTable records={history} />
        </section>
      )}
    </main>
  );
}
