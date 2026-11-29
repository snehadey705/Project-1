function OptionButton({ option, selected, letter, onClick }) {
  return (
    <button
      className={`option-button${selected ? " is-selected" : ""}`}
      type="button"
      aria-pressed={selected}
      onClick={onClick}
    >
      <span className="option-letter">{letter}</span>
      <span>{option}</span>
      <span className="option-check" aria-hidden="true">
        {selected ? "✓" : ""}
      </span>
    </button>
  );
}

export default OptionButton;
