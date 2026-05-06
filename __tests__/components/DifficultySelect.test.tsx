import { render, screen, fireEvent } from '@testing-library/react';
import { DifficultySelect } from '../../src/components/DifficultySelect';

describe('DifficultySelect', () => {
  const onSelect = jest.fn();

  beforeEach(() => {
    onSelect.mockClear();
  });

  it('renders title', () => {
    render(<DifficultySelect onSelect={onSelect} />);
    expect(screen.getByText('数独 Sudoku')).toBeInTheDocument();
  });

  it('renders subtitle', () => {
    render(<DifficultySelect onSelect={onSelect} />);
    expect(screen.getByText('选择难度开始游戏')).toBeInTheDocument();
  });

  it('renders three difficulty buttons', () => {
    render(<DifficultySelect onSelect={onSelect} />);
    expect(screen.getByText('简单')).toBeInTheDocument();
    expect(screen.getByText('中等')).toBeInTheDocument();
    expect(screen.getByText('困难')).toBeInTheDocument();
  });

  it('calls onSelect with correct difficulty when button is clicked', () => {
    render(<DifficultySelect onSelect={onSelect} />);

    const easyButton = screen.getByText('简单');
    fireEvent.click(easyButton);
    expect(onSelect).toHaveBeenCalledWith('easy');

    const mediumButton = screen.getByText('中等');
    fireEvent.click(mediumButton);
    expect(onSelect).toHaveBeenCalledWith('medium');

    const hardButton = screen.getByText('困难');
    fireEvent.click(hardButton);
    expect(onSelect).toHaveBeenCalledWith('hard');
  });
});
