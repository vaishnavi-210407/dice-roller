function Button({ onClick }) {
  return (
    <button className="roll-btn" onClick={onClick}>
      Roll Dice 🎲
    </button>
  );
}

export default Button;