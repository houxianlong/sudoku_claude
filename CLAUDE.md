# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Sudoku game built with React + TypeScript + Vite. Features three difficulty levels, timer, hint system, and keyboard navigation.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Run linter
npm lint

# Preview production build
npm run preview
```

## Architecture

### Core Logic (`src/logic/`)
- **generator.ts**: Puzzle generation using backtracking algorithm. Includes `generateCompleteBoard()`, `solveSudoku()`, and `createPuzzle()` for difficulty-based puzzle creation.
- **validator.ts**: Grid validation functions including `isValidRow()`, `isValidColumn()`, `isValidBlock()`, `isValidGrid()`, and `isCompleteAndValid()`.

### Hooks (`src/hooks/`)
- **useGame.ts**: Manages game state including board, puzzle, solution, selected cell, and hint tracking.
- **useTimer.ts**: Timer hook with start/stop/reset functionality.

### Components (`src/components/`)
- **Board.tsx**: Main 9×9 grid renderer with cell highlighting.
- **Cell.tsx**: Individual cell component with visual states (selected, initial, error).
- **NumberPad.tsx**: On-screen number input buttons with clear and hint actions.
- **Timer.tsx**: Displays elapsed time in MM:SS format.
- **DifficultySelect.tsx**: Game start screen with easy/medium/hard options.
- **Modal.tsx**: Victory modal with restart/home options.

### Types (`src/types/`)
- **index.ts**: Defines `Grid` (9×9 number array), `GameState`, `Difficulty`, and `DifficultyConfig`.

## Key Features

1. **Three Difficulty Levels**: Easy (51-61 clues), Medium (36-46 clues), Hard (26-36 clues)
2. **Keyboard Support**: Arrow keys to navigate, number keys 1-9 to fill, Delete/Backspace to clear
3. **Hint System**: Up to 3 hints per game
4. **Visual Feedback**: Selected cell highlighting, same-number highlighting, block borders

## Testing

Tests are located in `__tests__/`:
- Unit tests for validator and generator logic
- Component tests using React Testing Library
- Hook tests for useGame and useTimer

Run all tests: `npm test`
