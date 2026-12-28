import { useEffect, useRef } from "react";

export default function HangmanCanvas({ wrongGuesses }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Reset canvas before each redraw
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#2c3e50";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";

    const drawLine = (startX, startY, endX, endY) => {
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    };

    // Gallows (always visible)
    drawLine(20, 230, 120, 230); // Base
    drawLine(50, 230, 50, 20); // Vertical pole
    drawLine(50, 20, 150, 20); // Top beam
    drawLine(150, 20, 150, 50); // Rope

    // One body part per wrong guess, in order
    const parts = [
      () => {
        ctx.beginPath();
        ctx.arc(150, 70, 20, 0, Math.PI * 2); // Head
        ctx.stroke();
      },
      () => drawLine(150, 90, 150, 150), // Body
      () => drawLine(150, 110, 120, 135), // Left arm
      () => drawLine(150, 110, 180, 135), // Right arm
      () => drawLine(150, 150, 125, 190), // Left leg
      () => drawLine(150, 150, 175, 190), // Right leg
    ];
    parts.slice(0, wrongGuesses).forEach((draw) => draw());
  }, [wrongGuesses]);

  return (
    <canvas
      ref={canvasRef}
      width={200}
      height={240}
      role="img"
      aria-label={`Hangman: ${wrongGuesses} of 6 wrong guesses`}
    />
  );
}
