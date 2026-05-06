import { render, screen, fireEvent } from '@testing-library/react';
import { NumberPad } from '../../src/components/NumberPad';

describe('NumberPad', () => {
  const onNumber = jest.fn();
  const onClear = jest.fn();
  const onHint = jest.fn();

  beforeEach(() => {
    onNumber.mockClear();
    onClear.mockClear();
    onHint.mockClear();
  });

  it('renders all number buttons 1-9', () => {
    render(<NumberPad onNumber={onNumber} onClear={onClear} onHint={onHint} hintCount={0} maxHints={3} disabled={false} />);
    for (let i = 1; i <= 9; i++) {
      expect(screen.getByRole('button', { name: `Enter ${i}` })).toBeInTheDocument();
    }
  });

  it('calls onNumber when a number button is clicked', () => {
    render(<NumberPad onNumber={onNumber} onClear={onClear} onHint={onHint} hintCount={0} maxHints={3} disabled={false} />);
    const fiveButton = screen.getByRole('button', { name: 'Enter 5' });
    fireEvent.click(fiveButton);
    expect(onNumber).toHaveBeenCalledWith(5);
  });

  it('calls onClear when clear button is clicked', () => {
    render(<NumberPad onNumber={onNumber} onClear={onClear} onHint={onHint} hintCount={0} maxHints={3} disabled={false} />);
    const clearButton = screen.getByText('清除');
    fireEvent.click(clearButton);
    expect(onClear).toHaveBeenCalled();
  });

  it('calls onHint when hint button is clicked', () => {
    render(<NumberPad onNumber={onNumber} onClear={onClear} onHint={onHint} hintCount={0} maxHints={3} disabled={false} />);
    const hintButton = screen.getByText('提示 (3)');
    fireEvent.click(hintButton);
    expect(onHint).toHaveBeenCalled();
  });

  it('disables all buttons when disabled prop is true', () => {
    render(<NumberPad onNumber={onNumber} onClear={onClear} onHint={onHint} hintCount={0} maxHints={3} disabled={true} />);
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
      expect(button).toBeDisabled();
    });
  });

  it('disables hint button when hintCount >= maxHints', () => {
    render(<NumberPad onNumber={onNumber} onClear={onClear} onHint={onHint} hintCount={3} maxHints={3} disabled={false} />);
    const hintButton = screen.getByText('提示 (0)');
    expect(hintButton).toBeDisabled();
  });
});
