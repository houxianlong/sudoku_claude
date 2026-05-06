import type { Grid, Difficulty } from '../types';
import { DIFFICULTY_CONFIGS } from '../types';

/**
 * 检查网格中的位置是否可以填入给定值
 */
export function canPlace(grid: Grid, row: number, col: number, value: number): boolean {
  // 检查行
  for (let j = 0; j < 9; j++) {
    if (grid[row][j] === value) return false;
  }
  // 检查列
  for (let i = 0; i < 9; i++) {
    if (grid[i][col] === value) return false;
  }
  // 检查 3x3 宫
  const blockRow = Math.floor(row / 3) * 3;
  const blockCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[blockRow + i][blockCol + j] === value) return false;
    }
  }
  return true;
}

function findEmptyCell(grid: Grid): [number, number] | null {
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (grid[i][j] === 0) return [i, j];
    }
  }
  return null;
}

/**
 * 使用回溯算法求解数独
 */
export function solveSudoku(grid: Grid): boolean {
  const cell = findEmptyCell(grid);
  if (!cell) return true;
  const [row, col] = cell;
  for (let value = 1; value <= 9; value++) {
    if (canPlace(grid, row, col, value)) {
      grid[row][col] = value;
      if (solveSudoku(grid)) return true;
      grid[row][col] = 0;
    }
  }
  return false;
}

/**
 * 统计解的数量（最多查两个解，提高性能）
 */
function countSolutions(grid: Grid, limit: number = 2): number {
  const cell = findEmptyCell(grid);
  if (!cell) return 1;

  const [row, col] = cell;
  let count = 0;

  for (let value = 1; value <= 9; value++) {
    if (canPlace(grid, row, col, value)) {
      grid[row][col] = value;
      count += countSolutions(grid, limit - count);
      grid[row][col] = 0;
      if (count >= limit) return count;
    }
  }

  return count;
}

export function cloneGrid(grid: Grid): Grid {
  return grid.map(row => [...row]);
}

/**
 * 生成一个完整的合法数独终盘
 */
export function generateCompleteBoard(): Grid {
  const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));
  fillBoard(grid);
  return grid;
}

function fillBoard(grid: Grid): boolean {
  const cell = findEmptyCell(grid);
  if (!cell) return true;
  const [row, col] = cell;
  for (const value of shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
    if (canPlace(grid, row, col, value)) {
      grid[row][col] = value;
      if (fillBoard(grid)) return true;
      grid[row][col] = 0;
    }
  }
  return false;
}

function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * 基于完整终盘生成谜题
 * - 确保每行、每列、每宫都有最低提示数
 * - 第一行（Row 0）作为起始行，保留更多提示数让用户容易入手
 */
export function createPuzzle(solution: Grid, difficulty: Difficulty): Grid {
  const puzzle = cloneGrid(solution);
  const config = DIFFICULTY_CONFIGS[difficulty];
  const targetRemove = config.removeCount[0] +
    Math.floor(Math.random() * (config.removeCount[1] - config.removeCount[0] + 1));

  // 每行、每列、每宫的最低保留提示数
  const MIN_PER_ROW = 2;
  const MIN_PER_COL = 2;
  const MIN_PER_BLOCK = 3;
  const FIRST_ROW_MIN = 5; // 第一行至少保留 5 个提示数

  function countCluesInRow(grid: Grid, row: number): number {
    return grid[row].filter(v => v !== 0).length;
  }
  function countCluesInCol(grid: Grid, col: number): number {
    let count = 0;
    for (let i = 0; i < 9; i++) { if (grid[i][col] !== 0) count++; }
    return count;
  }
  function countCluesInBlock(grid: Grid, blockRow: number, blockCol: number): number {
    let count = 0;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[blockRow * 3 + i][blockCol * 3 + j] !== 0) count++;
      }
    }
    return count;
  }

  // 收集所有位置，第一行和中间宫优先保留
  const firstRowPositions: [number, number][] = [];
  const otherPositions: [number, number][] = [];
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (i === 0) {
        firstRowPositions.push([i, j]);
      } else {
        otherPositions.push([i, j]);
      }
    }
  }
  shuffleArray(firstRowPositions);
  shuffleArray(otherPositions);

  // 第一行只移除到保留 FIRST_ROW_MIN 个
  const firstRowKeep = Math.min(FIRST_ROW_MIN, 9 - Math.floor(targetRemove / 9));
  let firstRowRemoved = 0;
  const maxFirstRowRemove = 9 - firstRowKeep;

  for (const [row, col] of firstRowPositions) {
    if (firstRowRemoved >= maxFirstRowRemove) break;
    puzzle[row][col] = 0;
    firstRowRemoved++;
  }

  // 其他位置随机移除，但保留约束
  let removed = firstRowRemoved;
  for (const [row, col] of otherPositions) {
    if (removed >= targetRemove) break;
    if (puzzle[row][col] === 0) continue;

    const backup = puzzle[row][col];

    // 检查移除后是否违反最低约束
    if (countCluesInRow(puzzle, row) <= MIN_PER_ROW) continue;
    if (countCluesInCol(puzzle, col) <= MIN_PER_COL) continue;

    const blockRow = Math.floor(row / 3);
    const blockCol = Math.floor(col / 3);
    if (countCluesInBlock(puzzle, blockRow, blockCol) <= MIN_PER_BLOCK) continue;

    // 困难难度确保唯一解
    if (difficulty === 'hard') {
      puzzle[row][col] = 0;
      const testGrid = cloneGrid(puzzle);
      if (countSolutions(testGrid, 2) !== 1) {
        puzzle[row][col] = backup;
        continue;
      }
    } else {
      puzzle[row][col] = 0;
    }
    removed++;
  }

  return puzzle;
}
