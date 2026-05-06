import { useState, useCallback } from 'react';
import type { Grid, Difficulty } from '../types';
import { generateCompleteBoard, createPuzzle, cloneGrid } from '../logic/generator';
import { isCompleteAndValid } from '../logic/validator';

export interface GameState {
  puzzle: Grid;
  current: Grid;
  solution: Grid;
  difficulty: Difficulty;
  selectedCell: [number, number] | null;
  completed: boolean;
  hintCount: number;
  maxHints: number;
}

export function useGame() {
  const [game, setGame] = useState<GameState | null>(null);

  const newGame = useCallback((difficulty: Difficulty) => {
    const solution = generateCompleteBoard();
    const puzzle = createPuzzle(solution, difficulty);
    setGame({
      puzzle,
      current: cloneGrid(puzzle),
      solution,
      difficulty,
      selectedCell: null,
      completed: false,
      hintCount: 0,
      maxHints: 3,
    });
  }, []);

  const selectCell = useCallback((row: number, col: number) => {
    setGame(prev => prev ? { ...prev, selectedCell: [row, col] } : prev);
  }, []);

  const setValue = useCallback((value: number) => {
    setGame(prev => {
      if (!prev || prev.completed) return prev;
      const [row, col] = prev.selectedCell ?? [0, 0];
      if (prev.puzzle[row][col] !== 0) return prev; // 初始数字不可修改

      const newCurrent = cloneGrid(prev.current);
      newCurrent[row][col] = value;

      const completed = isCompleteAndValid(newCurrent);

      return {
        ...prev,
        current: newCurrent,
        completed,
      };
    });
  }, []);

  const clearCell = useCallback(() => {
    setGame(prev => {
      if (!prev || prev.completed) return prev;
      const [row, col] = prev.selectedCell ?? [0, 0];
      if (prev.puzzle[row][col] !== 0) return prev;

      const newCurrent = cloneGrid(prev.current);
      newCurrent[row][col] = 0;
      return { ...prev, current: newCurrent };
    });
  }, []);

  const useHint = useCallback(() => {
    setGame(prev => {
      if (!prev || prev.hintCount >= prev.maxHints) return prev;
      if (prev.completed) return prev;

      // 找到第一个空着或有错误的位置
      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          if (prev.current[i][j] !== prev.solution[i][j]) {
            const newCurrent = cloneGrid(prev.current);
            newCurrent[i][j] = prev.solution[i][j];
            const completed = isCompleteAndValid(newCurrent);
            return {
              ...prev,
              current: newCurrent,
              hintCount: prev.hintCount + 1,
              completed,
            };
          }
        }
      }
      return prev;
    });
  }, []);

  return { game, newGame, selectCell, setValue, clearCell, useHint };
}
