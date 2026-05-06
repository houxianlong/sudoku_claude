interface CellProps {
  value: number;
  isInitial: boolean;
  isSelected: boolean;
  isHighlighted: boolean;    // same row/col/block
  isSameValue: boolean;      // same number
  isError: boolean;
  onClick: () => void;
}

export function Cell({ value, isInitial, isSelected, isHighlighted, isSameValue, isError, onClick }: CellProps) {
  const classNames = [
    'cell',
    isSelected ? 'cell--selected' : '',
    isHighlighted ? 'cell--highlighted' : '',
    isSameValue ? 'cell--same-value' : '',
    isInitial ? 'cell--initial' : '',
    isError ? 'cell--error' : '',
    value === 0 ? 'cell--empty' : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classNames}
      onClick={onClick}
      aria-label={`Row ${Math.floor(0 / 9) + 1}, Column ${(0 % 9) + 1}${value ? `, value ${value}` : ', empty'}`}
    >
      {value !== 0 ? value : ''}
    </button>
  );
}
