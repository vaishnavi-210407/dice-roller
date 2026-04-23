import { useState } from "react";
import DiceDisplay from "./DiceDisplay";
import Button from "./Button";

function Dice() {
  const [number, setNumber] = useState(1);

  const rollDice = () => {
    const random = Math.floor(Math.random() * 6) + 1;
    setNumber(random);
  };

  return (
    <div className="container">
      <h1 className="title">🎲 Dice Roller</h1>

      <DiceDisplay number={number} />

      <Button onClick={rollDice} />
    </div>
  );
}

export default Dice;