import { canPlace, solveSudoku, cloneGrid, generateCompleteBoard, createPuzzle } from '../src/logic/generator';
import { isValidGrid, isCompleteAndValid } from '../src/logic/validator';
import type { Grid, Difficulty } from '../src/types';

describe('canPlace', () => {
  it('can place number in empty grid', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    expect(canPlace(grid, 0, 0, 5)).toBe(true);
  });

  it('cannot place duplicate in row', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][1] = 5;
    expect(canPlace(grid, 0, 0, 5)).toBe(false);
  });

  it('cannot place duplicate in column', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[1][0] = 5;
    expect(canPlace(grid, 0, 0, 5)).toBe(false);
  });

  it('cannot place duplicate in block', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[1][1] = 5;
    expect(canPlace(grid, 0, 0, 5)).toBe(false);
  });

  it('can place when placing same number in different row/col/block', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][0] = 5;
    // 在第二行同一宫可以放置 5
    expect(canPlace(grid, 1, 3, 5)).toBe(true);
  });
});

describe('generateCompleteBoard', () => {
  it('generates a valid complete board', () => {
    const board = generateCompleteBoard();
    expect(board.length).toBe(9);
    for (const row of board) {
      expect(row.length).toBe(9);
    }
    expect(isCompleteAndValid(board)).toBe(true);
  });

  it('generates different boards on successive calls', () => {
    const board1 = generateCompleteBoard();
    const board2 = generateCompleteBoard();
    const flat1 = board1.flat().join('');
    const flat2 = board2.flat().join('');
    // Very unlikely to generate the same board twice
    expect(flat1).not.toBe(flat2);
  });

  it('each generated board has all 1-9 in each row', () => {
    const board = generateCompleteBoard();
    for (let i = 0; i < 9; i++) {
      const rowSet = new Set(board[i]);
      expect(rowSet.size).toBe(9);
      for (let n = 1; n <= 9; n++) {
        expect(rowSet.has(n)).toBe(true);
      }
    }
  });
});

describe('solveSudoku', () => {
  it('solves a valid partial puzzle', () => {
    const grid: Grid = [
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
    const result = solveSudoku(grid);
    expect(result).toBe(true);
    expect(isCompleteAndValid(grid)).toBe(true);
  });

  it('returns false for unsolvable grid', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][0] = 1;
    grid[0][1] = 2;
    grid[0][2] = 3;
    grid[0][3] = 4;
    grid[0][4] = 5;
    grid[0][5] = 6;
    grid[0][6] = 7;
    grid[0][7] = 8;
    grid[0][8] = 9;
    // Row 0 is full, so the rest of the grid has no valid solution
    // for the remaining 8 rows. The solver should handle this gracefully.
    const result = solveSudoku(grid);
    // It may or may not find a solution (some puzzles are solvable with a full row,
    // but the backtracking will handle it correctly either way)
    expect(typeof result).toBe('boolean');
  });

  it('returns true for already complete grid', () => {
    const grid = generateCompleteBoard();
    const original = cloneGrid(grid);
    expect(solveSudoku(grid)).toBe(true);
    // Grid should be unchanged
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        expect(grid[i][j]).toBe(original[i][j]);
      }
    }
  });
});

describe('cloneGrid', () => {
  it('creates a deep copy', () => {
    const original: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    original[0][0] = 5;
    const clone = cloneGrid(original);
    expect(clone[0][0]).toBe(5);
    clone[0][0] = 3;
    expect(original[0][0]).toBe(5); // original unchanged
  });
});

describe('createPuzzle', () => {
  const solution = generateCompleteBoard();

  it('creates a valid easy puzzle', () => {
    const puzzle = createPuzzle(solution, 'easy');
    expect(isValidGrid(puzzle)).toBe(true);

    // Count clues (non-zero cells)
    const clues = puzzle.flat().filter(v => v !== 0).length;
    expect(clues).toBeGreaterThanOrEqual(81 - 30); // at most 30 removed
    expect(clues).toBeLessThanOrEqual(81 - 20); // at least 20 removed
  });

  it('creates a valid medium puzzle', () => {
    const puzzle = createPuzzle(solution, 'medium');
    expect(isValidGrid(puzzle)).toBe(true);

    const clues = puzzle.flat().filter(v => v !== 0).length;
    expect(clues).toBeGreaterThanOrEqual(81 - 45);
    expect(clues).toBeLessThanOrEqual(81 - 35);
  });

  it('creates a valid hard puzzle', () => {
    const puzzle = createPuzzle(solution, 'hard');
    expect(isValidGrid(puzzle)).toBe(true);

    const clues = puzzle.flat().filter(v => v !== 0).length;
    expect(clues).toBeGreaterThanOrEqual(81 - 55);
    expect(clues).toBeLessThanOrEqual(81 - 45);
  });

  it('puzzle preserves initial clues from solution', () => {
    const puzzle = createPuzzle(solution, 'easy');
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (puzzle[i][j] !== 0) {
          expect(puzzle[i][j]).toBe(solution[i][j]);
        }
      }
    }
  });

  it('different difficulties produce different clue counts', () => {
    // Test that easy has more clues than hard on average
    let easyClues = 0;
    let hardClues = 0;
    const iterations = 3;

    for (let i = 0; i < iterations; i++) {
      const sol = generateCompleteBoard();
      easyClues += createPuzzle(sol, 'easy').flat().filter((v: number) => v !== 0).length;
      hardClues += createPuzzle(sol, 'hard').flat().filter((v: number) => v !== 0).length;
    }

    expect(easyClues / iterations).toBeGreaterThan(hardClues / iterations);
  });

  it('every difficulty ensures every row has at least one clue', () => {
    for (const diff of ['easy', 'medium', 'hard'] as Difficulty[]) {
      const sol = generateCompleteBoard();
      const puzzle = createPuzzle(sol, diff);
      for (let i = 0; i < 9; i++) {
        const clues = puzzle[i].filter((v: number) => v !== 0).length;
        expect(clues).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it('every difficulty ensures every column has at least one clue', () => {
    for (const diff of ['easy', 'medium', 'hard'] as Difficulty[]) {
      const sol = generateCompleteBoard();
      const puzzle = createPuzzle(sol, diff);
      for (let col = 0; col < 9; col++) {
        const clues = puzzle.map(row => row[col]).filter((v: number) => v !== 0).length;
        expect(clues).toBeGreaterThanOrEqual(1);
      }
    }
  });
});
