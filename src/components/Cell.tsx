interface CellProps {
  row: number;
  col: number;
  value: number;
  isInitial: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
  isSameValue: boolean;
  isError: boolean;
  onClick: () => void;
}

export function Cell({ row, col, value, isInitial, isSelected, isHighlighted, isSameValue, isError, onClick }: CellProps) {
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
      aria-label={`Row ${row + 1}, Column ${col + 1}${value ? `, value ${value}` : ', empty'}`}
    >
      {value !== 0 ? value : ''}
    </button>
  );
}
