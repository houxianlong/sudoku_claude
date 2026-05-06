import type { Difficulty } from '../types';
import { DIFFICULTY_CONFIGS } from '../types';

interface DifficultySelectProps {
  onSelect: (d: Difficulty) => void;
}

export function DifficultySelect({ onSelect }: DifficultySelectProps) {
  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

  return (
    <div className="difficulty-select">
      <h1 className="difficulty-select__title">数独 Sudoku</h1>
      <p className="difficulty-select__subtitle">选择难度开始游戏</p>
      <div className="difficulty-select__buttons">
        {difficulties.map(d => (
          <button
            key={d}
            className={`difficulty-select__btn difficulty-select__btn--${d}`}
            onClick={() => onSelect(d)}
          >
            {DIFFICULTY_CONFIGS[d].name}
          </button>
        ))}
      </div>
    </div>
  );
}
