import { useId, useState } from "react";

export default function GuessForm({ label, onGuess, disabled, ...inputProps }) {
  const id = useId();
  const [value, setValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault(); // Enter and the button both submit
    const input = event.currentTarget.elements.guess;
    onGuess(value);
    input.focus();
    input.select(); // the next keystroke replaces the old guess
  };

  return (
    <form className="guess-row" onSubmit={handleSubmit}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name="guess"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={(e) => e.target.select()}
        disabled={disabled}
        autoComplete="off"
        {...inputProps}
      />
      <button type="submit" disabled={disabled}>
        Guess
      </button>
    </form>
  );
}
