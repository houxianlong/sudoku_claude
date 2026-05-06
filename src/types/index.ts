/**
 * 数独核心类型定义
 */

// 网格类型：9x9 二维数组
export type Grid = number[][];

// 游戏状态
export type GameState = {
  board: Grid;         // 完整网格（包含答案）
  puzzle: Grid;        // 玩家看到的谜题（初始数字）
  solution: Grid;      // 解决方案
  current: Grid;       // 玩家当前进度
  difficulty: Difficulty;
  errors: boolean;     // 是否有错误输入
  completed: boolean;  // 是否完成
};

// 难度级别
export type Difficulty = 'easy' | 'medium' | 'hard';

// 难度配置
export interface DifficultyConfig {
  name: string;
  removeCount: [min: number, max: number]; // 移除数字的数量范围
}

// 难度配置常量
export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: { name: '简单', removeCount: [20, 30] },
  medium: { name: '中等', removeCount: [35, 45] },
  hard: { name: '困难', removeCount: [45, 55] },
};

// Cell 显示属性
export type CellDisplay = {
  value: number;
  isInitial: boolean;    // 是否是初始数字
  isError: boolean;      // 是否有错误
  isSelected: boolean;   // 是否被选中
  isRelated: boolean;    // 是否相关（相同数字）
  isInBlock: boolean;    // 是否在同一个宫
};
