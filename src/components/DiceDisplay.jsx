function DiceDisplay({ number }) {

  const dotPositions = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9]
  };

  return (
    <div className="dice">
      {[...Array(9)].map((_, index) => {
        const pos = index + 1;
        return (
          <div key={pos} className="cell">
            {dotPositions[number].includes(pos) && (
              <span className="dot"></span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default DiceDisplay;