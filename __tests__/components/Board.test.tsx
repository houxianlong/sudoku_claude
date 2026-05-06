import { render, screen, fireEvent } from '@testing-library/react';
import { Board } from '../../src/components/Board';
import type { Grid } from '../../src/types';

describe('Board', () => {
  const createPuzzle = (value: number): Grid => Array.from({ length: 9 }, () => Array(9).fill(value));

  const puzzle: Grid = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9],
  ];

  const current: Grid = createPuzzle(0);
  current[0][0] = 5; current[0][1] = 3; current[0][4] = 7;

  it('renders all cells', () => {
    render(<Board puzzle={puzzle} current={current} selectedCell={[0, 0]} onCellClick={() => {}} />);
    const cells = document.querySelectorAll('.cell');
    expect(cells.length).toBe(81);
  });

  it('displays initial numbers correctly', () => {
    render(<Board puzzle={puzzle} current={current} selectedCell={[0, 0]} onCellClick={() => {}} />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('highlights selected cell', () => {
    render(<Board puzzle={puzzle} current={current} selectedCell={[0, 0]} onCellClick={() => {}} />);
    const firstCell = document.querySelector('.cell') as HTMLElement;
    expect(firstCell.classList.contains('cell--selected')).toBe(true);
  });

  it('calls onCellClick when cell is clicked', () => {
    const handleClick = jest.fn();
    render(<Board puzzle={puzzle} current={current} selectedCell={[0, 0]} onCellClick={handleClick} />);
    const firstCell = document.querySelector('.cell') as HTMLElement;
    fireEvent.click(firstCell);
    expect(handleClick).toHaveBeenCalledWith(0, 0);
  });
});
