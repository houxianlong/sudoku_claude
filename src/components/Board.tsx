import type { Grid } from '../types';
import { Cell } from './Cell';

interface BoardProps {
  puzzle: Grid;
  current: Grid;
  solution: Grid;
  selectedCell: [number, number] | null;
  onCellClick: (row: number, col: number) => void;
}

export function Board({ puzzle, current, solution, selectedCell, onCellClick }: BoardProps) {
  const [selRow, selCol] = selectedCell ?? [-1, -1];
  const selectedValue = selectedCell ? current[selRow][selCol] : 0;

  // 计算高亮行列宫
  const blockRow = Math.floor(selRow / 3) * 3;
  const blockCol = Math.floor(selCol / 3) * 3;

  return (
    <div className="board" role="grid" aria-label="Sudoku board">
      {current.map((row, ri) => (
        <div key={ri} className="board__row" role="row">
          {row.map((val, ci) => {
            const isSelected = ri === selRow && ci === selCol;
            const isHighlighted =
              (selectedCell !== null) &&
              (ri === selRow || ci === selCol ||
               (ri >= blockRow && ri < blockRow + 3 && ci >= blockCol && ci < blockCol + 3));
            const isSameValue = selectedValue !== 0 && val === selectedValue && !isSelected;
            // 错误检测：当前值不为 0 且与 solution 不匹配
            const isError = val !== 0 && puzzle[ri][ci] === 0 && val !== solution[ri][ci];

            return (
              <Cell
                key={`${ri}-${ci}`}
                row={ri}
                col={ci}
                value={val}
                isInitial={puzzle[ri][ci] !== 0}
                isSelected={isSelected}
                isHighlighted={isHighlighted}
                isSameValue={isSameValue}
                isError={isError}
                onClick={() => onCellClick(ri, ci)}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
