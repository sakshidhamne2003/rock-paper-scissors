import { useState } from "react";
import "./App.css";

type Choice = "Rock" | "Paper" | "Scissors";

const choices: Choice[] = ["Rock", "Paper", "Scissors"];

function App() {
  const [userChoice, setUserChoice] = useState<Choice | "">("");
  const [computerChoice, setComputerChoice] = useState<Choice | "">("");
  const [result, setResult] = useState("");

  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const getComputerChoice = (): Choice => {
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
  };

  const decideWinner = (user: Choice, computer: Choice) => {
    if (user === computer) {
      setResult("It's a Draw 😐");
      return;
    }

    if (
      (user === "Rock" && computer === "Scissors") ||
      (user === "Scissors" && computer === "Paper") ||
      (user === "Paper" && computer === "Rock")
    ) {
      setResult("You Win 🎉");
      setUserScore((prev) => prev + 1);
    } else {
      setResult("You Lose 😢");
      setComputerScore((prev) => prev + 1);
    }
  };

  const handleClick = (choice: Choice) => {
    const compChoice = getComputerChoice();
    setUserChoice(choice);
    setComputerChoice(compChoice);
    decideWinner(choice, compChoice);
  };

  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setResult("");
    setUserScore(0);
    setComputerScore(0);
  };

  return (
    <div className="game-container">
      <h1>🪨 Rock Paper Scissors ✂️</h1>

      {/* SCORE BOARD */}
      <div className="score-board">
        <h2>User: {userScore} | Computer: {computerScore}</h2>
      </div>

      {/* BUTTONS */}
      <div className="buttons">
        <button onClick={() => handleClick("Rock")}>🪨 Rock</button>
        <button onClick={() => handleClick("Paper")}>📄 Paper</button>
        <button onClick={() => handleClick("Scissors")}>✂️ Scissors</button>
      </div>

      {/* RESULT */}
      {userChoice && (
        <div className="result">
          <p><strong>Your Choice:</strong> {userChoice}</p>
          <p><strong>Computer Choice:</strong> {computerChoice}</p>
          <h2>{result}</h2>
        </div>
      )}

      {/* RESET */}
      <button onClick={resetGame} style={{ marginTop: "40px" }}>
        🔁 Reset Game
      </button>
    </div>
  );
}

export default App;
