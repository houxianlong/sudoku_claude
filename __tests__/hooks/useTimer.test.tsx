import { renderHook, act } from '@testing-library/react';
import { useTimer } from '../../src/hooks/useTimer';

describe('useTimer', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('initializes with elapsed = 0 and running = false', () => {
    const { result } = renderHook(() => useTimer());
    expect(result.current.elapsed).toBe(0);
    expect(result.current.running).toBe(false);
  });

  it('starts the timer when start is called', () => {
    const { result } = renderHook(() => useTimer());
    act(() => { result.current.start(); });
    expect(result.current.running).toBe(true);
  });

  it('increments elapsed time while running', () => {
    const { result } = renderHook(() => useTimer());

    act(() => { result.current.start(); });
    expect(result.current.elapsed).toBe(0);

    act(() => { jest.advanceTimersByTime(1000); });
    expect(result.current.elapsed).toBe(1);

    act(() => { jest.advanceTimersByTime(2000); });
    expect(result.current.elapsed).toBe(3);
  });

  it('stops the timer when stop is called', () => {
    const { result } = renderHook(() => useTimer());

    act(() => { result.current.start(); });
    expect(result.current.running).toBe(true);

    act(() => { result.current.stop(); });
    expect(result.current.running).toBe(false);
  });

  it('does not increment elapsed time when stopped', () => {
    const { result } = renderHook(() => useTimer());

    act(() => { result.current.start(); });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(result.current.elapsed).toBe(1);

    act(() => { result.current.stop(); });
    act(() => { jest.advanceTimersByTime(5000); });
    expect(result.current.elapsed).toBe(1);
  });

  it('resets elapsed to 0', () => {
    const { result } = renderHook(() => useTimer());

    act(() => { result.current.start(); });
    act(() => { jest.advanceTimersByTime(3000); });
    expect(result.current.elapsed).toBe(3);

    act(() => { result.current.reset(); });
    expect(result.current.elapsed).toBe(0);
    expect(result.current.running).toBe(false);
  });

  it('can restart after stopping', () => {
    const { result } = renderHook(() => useTimer());

    act(() => { result.current.start(); });
    act(() => { jest.advanceTimersByTime(1000); });

    act(() => { result.current.stop(); });
    act(() => { result.current.start(); });
    act(() => { jest.advanceTimersByTime(2000); });

    expect(result.current.elapsed).toBe(3);
  });
});
