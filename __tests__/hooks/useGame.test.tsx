import { renderHook, act } from '@testing-library/react';
import { useGame } from '../../src/hooks/useGame';

describe('useGame', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('initializes with null game state', () => {
    const { result } = renderHook(() => useGame());
    expect(result.current.game).toBeNull();
  });

  it('starts a new game with given difficulty', () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.newGame('easy');
    });

    expect(result.current.game).not.toBeNull();
    expect(result.current.game?.difficulty).toBe('easy');
    expect(result.current.game?.puzzle.length).toBe(9);
    expect(result.current.game?.solution.length).toBe(9);
  });

  it('creates puzzle with correct clue count for each difficulty', () => {
    const { result } = renderHook(() => useGame());

    // Test easy (81 - 30 to 81 - 20 clues = 51-61 clues)
    act(() => { result.current.newGame('easy'); });
    const easyClues = result.current.game!.puzzle.flat().filter((v: number) => v !== 0).length;
    expect(easyClues).toBeGreaterThanOrEqual(51);
    expect(easyClues).toBeLessThanOrEqual(61);

    // Test medium (81 - 45 to 81 - 35 clues = 36-46 clues)
    act(() => { result.current.newGame('medium'); });
    const mediumClues = result.current.game!.puzzle.flat().filter((v: number) => v !== 0).length;
    expect(mediumClues).toBeGreaterThanOrEqual(36);
    expect(mediumClues).toBeLessThanOrEqual(46);

    // Test hard (81 - 55 to 81 - 45 clues = 26-36 clues)
    act(() => { result.current.newGame('hard'); });
    const hardClues = result.current.game!.puzzle.flat().filter((v: number) => v !== 0).length;
    expect(hardClues).toBeGreaterThanOrEqual(26);
    expect(hardClues).toBeLessThanOrEqual(36);
  });

  it('selects a cell when selectCell is called', () => {
    const { result } = renderHook(() => useGame());

    act(() => { result.current.newGame('easy'); });
    act(() => { result.current.selectCell(3, 4); });

    expect(result.current.game?.selectedCell).toEqual([3, 4]);
  });

  it('does not modify initial cells when setValue is called', () => {
    const { result } = renderHook(() => useGame());

    act(() => { result.current.newGame('easy'); });
    const initialPuzzle = result.current.game!.puzzle[0][0];

    act(() => { result.current.setValue(9); });

    expect(result.current.game?.puzzle[0][0]).toBe(initialPuzzle);
  });

  it('allows modifying non-initial cells', () => {
    const { result } = renderHook(() => useGame());

    act(() => { result.current.newGame('easy'); });
    act(() => { result.current.selectCell(0, 2); });

    act(() => { result.current.setValue(7); });

    expect(result.current.game?.current[0][2]).toBe(7);
  });

  it('clears a cell when clearCell is called', () => {
    const { result } = renderHook(() => useGame());

    act(() => { result.current.newGame('easy'); });
    act(() => { result.current.selectCell(0, 2); });
    act(() => { result.current.setValue(7); });
    expect(result.current.game?.current[0][2]).toBe(7);

    act(() => { result.current.clearCell(); });
    expect(result.current.game?.current[0][2]).toBe(0);
  });

  it('tracks hint usage correctly', () => {
    const { result } = renderHook(() => useGame());

    act(() => { result.current.newGame('easy'); });
    expect(result.current.game?.hintCount).toBe(0);

    act(() => { result.current.useHint(); });
    expect(result.current.game?.hintCount).toBeGreaterThan(0);
  });

  it('limits hints to maxHints', () => {
    const { result } = renderHook(() => useGame());

    act(() => { result.current.newGame('easy'); });

    // Simulate using all hints
    act(() => { result.current.useHint(); });
    act(() => { result.current.useHint(); });
    act(() => { result.current.useHint(); });

    expect(result.current.game?.hintCount).toBe(3);

    // Attempting to use more hints shouldn't increase beyond limit
    act(() => { result.current.useHint(); });
    expect(result.current.game?.hintCount).toBe(3);
  });
});
