import { render, screen, fireEvent } from '@testing-library/react';
import { Modal } from '../../src/components/Modal';

describe('Modal', () => {
  const onRestart = jest.fn();
  const onHome = jest.fn();
  const message = '恭喜完成！用时 00:05';

  beforeEach(() => {
    onRestart.mockClear();
    onHome.mockClear();
  });

  it('renders the success message', () => {
    render(<Modal message={message} onRestart={onRestart} onHome={onHome} />);
    expect(screen.getByText(message)).toBeInTheDocument();
  });

  it('renders restart button', () => {
    render(<Modal message={message} onRestart={onRestart} onHome={onHome} />);
    expect(screen.getByText('再来一局')).toBeInTheDocument();
  });

  it('renders home button', () => {
    render(<Modal message={message} onRestart={onRestart} onHome={onHome} />);
    expect(screen.getByText('返回首页')).toBeInTheDocument();
  });

  it('calls onRestart when restart button is clicked', () => {
    render(<Modal message={message} onRestart={onRestart} onHome={onHome} />);
    const restartButton = screen.getByText('再来一局');
    fireEvent.click(restartButton);
    expect(onRestart).toHaveBeenCalled();
  });

  it('calls onHome when home button is clicked', () => {
    render(<Modal message={message} onRestart={onRestart} onHome={onHome} />);
    const homeButton = screen.getByText('返回首页');
    fireEvent.click(homeButton);
    expect(onHome).toHaveBeenCalled();
  });
});
