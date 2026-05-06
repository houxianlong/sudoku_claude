import type { Grid } from '../types';

/**
 * 检查一行是否有效（无重复数字 1-9）
 */
export function isValidRow(row: number[]): boolean {
  const nums = row.filter(n => n !== 0);
  return new Set(nums).size === nums.length;
}

/**
 * 检查一列是否有效
 */
export function isValidColumn(grid: Grid, colIndex: number): boolean {
  const column = grid.map(row => row[colIndex]);
  return isValidRow(column);
}

/**
 * 检查 3x3 宫是否有效
 */
export function isValidBlock(grid: Grid, blockRow: number, blockCol: number): boolean {
  const nums: number[] = [];

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const value = grid[blockRow * 3 + i][blockCol * 3 + j];
      if (value !== 0) {
        nums.push(value);
      }
    }
  }

  return new Set(nums).size === nums.length;
}

/**
 * 验证整个网格是否有效（没有冲突）
 * 不要求完全填满，只检查已有数字是否有冲突
 */
export function isValidGrid(grid: Grid): boolean {
  // 检查所有行
  for (let i = 0; i < 9; i++) {
    if (!isValidRow(grid[i])) {
      return false;
    }
  }

  // 检查所有列
  for (let j = 0; j < 9; j++) {
    if (!isValidColumn(grid, j)) {
      return false;
    }
  }

  // 检查所有宫
  for (let bi = 0; bi < 3; bi++) {
    for (let bj = 0; bj < 3; bj++) {
      if (!isValidBlock(grid, bi, bj)) {
        return false;
      }
    }
  }

  return true;
}

/**
 * 检查网格是否完整且有效（游戏胜利条件）
 */
export function isCompleteAndValid(grid: Grid): boolean {
  // 先检查是否有空位
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (grid[i][j] === 0) {
        return false;
      }
    }
  }

  // 再检查是否有效
  return isValidGrid(grid);
}

/**
 * 检查单个单元格的值是否合法（给定位置和值）
 */
export function isValidMove(grid: Grid, row: number, col: number, value: number): boolean {
  if (value === 0) return true; // 清空操作总是合法的

  // 临时设置值
  const originalValue = grid[row][col];
  grid[row][col] = value;

  const isValid = isValidGrid(grid);

  // 恢复原值
  grid[row][col] = originalValue;

  return isValid;
}
