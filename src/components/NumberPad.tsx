interface NumberPadProps {
  onNumber: (n: number) => void;
  onClear: () => void;
  onHint: () => void;
  hintCount: number;
  maxHints: number;
  disabled: boolean;
}

export function NumberPad({ onNumber, onClear, onHint, hintCount, maxHints, disabled }: NumberPadProps) {
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div className="number-pad">
      <div className="number-pad__grid">
        {nums.map(n => (
          <button
            key={n}
            className="number-pad__btn"
            onClick={() => onNumber(n)}
            disabled={disabled}
            aria-label={`Enter ${n}`}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="number-pad__actions">
        <button
          className="number-pad__action-btn"
          onClick={onClear}
          disabled={disabled}
        >
          清除
        </button>
        <button
          className="number-pad__action-btn number-pad__action-btn--hint"
          onClick={onHint}
          disabled={disabled || hintCount >= maxHints}
        >
          提示 ({maxHints - hintCount})
        </button>
      </div>
    </div>
  );
}
