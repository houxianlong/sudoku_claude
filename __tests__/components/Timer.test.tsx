import { render, screen } from '@testing-library/react';
import { Timer } from '../../src/components/Timer';

describe('Timer', () => {
  it('renders formatted time for single digit minutes and seconds', () => {
    render(<Timer elapsed={5} />);
    expect(screen.getByText('00:05')).toBeInTheDocument();
  });

  it('renders formatted time with leading zeros', () => {
    render(<Timer elapsed={0} />);
    expect(screen.getByText('00:00')).toBeInTheDocument();
  });

  it('renders correct minutes and seconds format', () => {
    render(<Timer elapsed={65} />);
    expect(screen.getByText('01:05')).toBeInTheDocument();
  });

  it('renders longer time correctly', () => {
    render(<Timer elapsed={125} />);
    expect(screen.getByText('02:05')).toBeInTheDocument();
  });
});
