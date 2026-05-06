import { useState, useEffect, useCallback } from 'react';
import type { Difficulty } from './types';
import { useGame } from './hooks/useGame';
import { useTimer } from './hooks/useTimer';
import { Board } from './components/Board';
import { NumberPad } from './components/NumberPad';
import { Timer } from './components/Timer';
import { DifficultySelect } from './components/DifficultySelect';
import { Modal } from './components/Modal';
import './App.css';

type Screen = 'menu' | 'game';

function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const { game, newGame, selectCell, setValue, clearCell, useHint } = useGame();
  const timer = useTimer();

  const startGame = useCallback((difficulty: Difficulty) => {
    newGame(difficulty);
    timer.reset();
    setScreen('game');
  }, [newGame, timer]);

  useEffect(() => {
    if (screen === 'game' && game && !game.completed && !timer.running) {
      timer.start();
    }
    if (game?.completed && timer.running) {
      timer.stop();
    }
  }, [screen, game?.completed, timer]);

  const handleRestart = () => {
    if (game) {
      startGame(game.difficulty);
    }
  };

  const handleHome = () => {
    timer.reset();
    setScreen('menu');
  };

  // 键盘事件监听
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!game || game.completed || screen !== 'game') return;

      const key = e.key;
      if (key >= '1' && key <= '9') {
        setValue(parseInt(key));
      } else if (key === 'Backspace' || key === 'Delete' || key === '0') {
        clearCell();
      } else if (key === 'ArrowUp' && game.selectedCell) {
        e.preventDefault();
        const [r, c] = game.selectedCell;
        selectCell(Math.max(0, r - 1), c);
      } else if (key === 'ArrowDown' && game.selectedCell) {
        e.preventDefault();
        const [r, c] = game.selectedCell;
        selectCell(Math.min(8, r + 1), c);
      } else if (key === 'ArrowLeft' && game.selectedCell) {
        e.preventDefault();
        const [r, c] = game.selectedCell;
        selectCell(r, Math.max(0, c - 1));
      } else if (key === 'ArrowRight' && game.selectedCell) {
        e.preventDefault();
        const [r, c] = game.selectedCell;
        selectCell(r, Math.min(8, c + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [game, screen, setValue, clearCell, selectCell]);

  if (screen === 'menu') {
    return <DifficultySelect onSelect={startGame} />;
  }

  if (!game) return null;

  return (
    <div className="game">
      <div className="game__header">
        <button className="game__back" onClick={handleHome}>
          &larr; 首页
        </button>
        <Timer elapsed={timer.elapsed} />
      </div>
      <div className="game__info">
        <span className="game__difficulty">
          {game.difficulty === 'easy' ? '简单' : game.difficulty === 'medium' ? '中等' : '困难'}
        </span>
      </div>
      <Board
        puzzle={game.puzzle}
        current={game.current}
        solution={game.solution}
        selectedCell={game.selectedCell}
        onCellClick={selectCell}
      />
      <NumberPad
        onNumber={setValue}
        onClear={clearCell}
        onHint={useHint}
        hintCount={game.hintCount}
        maxHints={game.maxHints}
        disabled={game.completed}
      />
      {game.completed && (
        <Modal
          message={`恭喜完成！用时 ${formatTime(timer.elapsed)}`}
          onRestart={handleRestart}
          onHome={handleHome}
        />
      )}
    </div>
  );
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default App;
