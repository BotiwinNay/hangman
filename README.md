# Hangman (React + Vite)

    npm install
    npm run dev

## Score formula
- 10 points per letter position revealed by single-letter guesses
- Win: +10 points per remaining life (6 - wrong guesses)
- Solving with a whole-word guess: +20 points per still-hidden position

A lost round keeps only the points for revealed letters.

## Notes
- A whole-word guess made of letters only counts as valid, whatever its length.
- If the definition contains the answer, it is masked in the hint.
