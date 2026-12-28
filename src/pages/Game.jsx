import { useState } from "react";
import Hangman from "../components/Hangman.jsx";

export default function Game() {
  const [round, setRound] = useState(1);

  // A new key remounts Hangman, which resets the word, guesses,
  // counters, drawing and result all at once.
  return <Hangman key={round} onNewRound={() => setRound((r) => r + 1)} />;
}
