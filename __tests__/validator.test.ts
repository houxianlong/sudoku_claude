import { isValidRow, isValidColumn, isValidBlock, isValidGrid, isCompleteAndValid, isValidMove } from '../src/logic/validator';
import type { Grid } from '../src/types';

describe('isValidRow', () => {
  it('valid row with no duplicates', () => {
    expect(isValidRow([1, 2, 3, 4, 5, 6, 7, 8, 9])).toBe(true);
  });

  it('valid row with zeros (empty cells)', () => {
    expect(isValidRow([1, 0, 3, 0, 5, 0, 7, 0, 9])).toBe(true);
  });

  it('invalid row with duplicates', () => {
    expect(isValidRow([1, 2, 3, 4, 5, 6, 7, 8, 1])).toBe(false);
  });

  it('invalid row with duplicates and zeros', () => {
    expect(isValidRow([1, 0, 1, 0, 2, 0, 0, 0, 0])).toBe(false);
  });

  it('empty row is valid', () => {
    expect(isValidRow([0, 0, 0, 0, 0, 0, 0, 0, 0])).toBe(true);
  });
});

describe('isValidColumn', () => {
  it('valid column with no duplicates', () => {
    const grid: Grid = [
      [1, 0, 0, 0, 0, 0, 0, 0, 0],
      [2, 0, 0, 0, 0, 0, 0, 0, 0],
      [3, 0, 0, 0, 0, 0, 0, 0, 0],
      [4, 0, 0, 0, 0, 0, 0, 0, 0],
      [5, 0, 0, 0, 0, 0, 0, 0, 0],
      [6, 0, 0, 0, 0, 0, 0, 0, 0],
      [7, 0, 0, 0, 0, 0, 0, 0, 0],
      [8, 0, 0, 0, 0, 0, 0, 0, 0],
      [9, 0, 0, 0, 0, 0, 0, 0, 0],
    ];
    expect(isValidColumn(grid, 0)).toBe(true);
  });

  it('invalid column with duplicates', () => {
    const grid: Grid = [
      [1, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ];
    expect(isValidColumn(grid, 0)).toBe(false);
  });
});

describe('isValidBlock', () => {
  it('valid 3x3 block', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][0] = 1; grid[0][1] = 2; grid[0][2] = 3;
    grid[1][0] = 4; grid[1][1] = 5; grid[1][2] = 6;
    grid[2][0] = 7; grid[2][1] = 8; grid[2][2] = 9;
    expect(isValidBlock(grid, 0, 0)).toBe(true);
  });

  it('invalid 3x3 block with duplicate', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][0] = 1; grid[0][1] = 2; grid[0][2] = 3;
    grid[1][0] = 4; grid[1][1] = 1; grid[1][2] = 6; // duplicate 1
    grid[2][0] = 7; grid[2][1] = 8; grid[2][2] = 9;
    expect(isValidBlock(grid, 0, 0)).toBe(false);
  });
});

describe('isValidGrid', () => {
  it('empty grid is valid', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    expect(isValidGrid(grid)).toBe(true);
  });

  it('valid complete grid passes', () => {
    const grid: Grid = [
      [5, 3, 4, 6, 7, 8, 9, 1, 2],
      [6, 7, 2, 1, 9, 5, 3, 4, 8],
      [1, 9, 8, 3, 4, 2, 5, 6, 7],
      [8, 5, 9, 7, 6, 1, 4, 2, 3],
      [4, 2, 6, 8, 5, 3, 7, 9, 1],
      [7, 1, 3, 9, 2, 4, 8, 5, 6],
      [9, 6, 1, 5, 3, 7, 2, 8, 4],
      [2, 8, 7, 4, 1, 9, 6, 3, 5],
      [3, 4, 5, 2, 8, 6, 1, 7, 9],
    ];
    expect(isValidGrid(grid)).toBe(true);
  });

  it('grid with row conflict fails', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][0] = 1;
    grid[0][1] = 1; // row conflict
    expect(isValidGrid(grid)).toBe(false);
  });

  it('grid with column conflict fails', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][0] = 1;
    grid[1][0] = 1; // column conflict
    expect(isValidGrid(grid)).toBe(false);
  });

  it('grid with block conflict fails', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][0] = 1;
    grid[0][1] = 2;
    grid[0][2] = 3;
    grid[1][0] = 4;
    grid[1][1] = 5;
    grid[1][2] = 6;
    grid[2][0] = 7;
    grid[2][2] = 9;
    grid[2][1] = 1; // block conflict (1 already in the block)
    expect(isValidGrid(grid)).toBe(false);
  });
});

describe('isCompleteAndValid', () => {
  it('incomplete grid returns false', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    expect(isCompleteAndValid(grid)).toBe(false);
  });

  it('partial fill returns false', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][0] = 1;
    expect(isCompleteAndValid(grid)).toBe(false);
  });

  it('complete invalid grid returns false', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(1));
    expect(isCompleteAndValid(grid)).toBe(false);
  });

  it('complete valid grid returns true', () => {
    const grid: Grid = [
      [5, 3, 4, 6, 7, 8, 9, 1, 2],
      [6, 7, 2, 1, 9, 5, 3, 4, 8],
      [1, 9, 8, 3, 4, 2, 5, 6, 7],
      [8, 5, 9, 7, 6, 1, 4, 2, 3],
      [4, 2, 6, 8, 5, 3, 7, 9, 1],
      [7, 1, 3, 9, 2, 4, 8, 5, 6],
      [9, 6, 1, 5, 3, 7, 2, 8, 4],
      [2, 8, 7, 4, 1, 9, 6, 3, 5],
      [3, 4, 5, 2, 8, 6, 1, 7, 9],
    ];
    expect(isCompleteAndValid(grid)).toBe(true);
  });
});

describe('isValidMove', () => {
  it('clearing is always valid', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    expect(isValidMove(grid, 0, 0, 0)).toBe(true);
  });

  it('valid move returns true', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    expect(isValidMove(grid, 0, 0, 5)).toBe(true);
  });

  it('move causing conflict returns false', () => {
    const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    grid[0][1] = 5; // same row
    expect(isValidMove(grid, 0, 0, 5)).toBe(false);
  });
});
