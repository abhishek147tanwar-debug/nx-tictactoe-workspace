import { render, screen } from '@testing-library/react';
import { ScoreBoard } from './ScoreBoard';

describe('ScoreBoard', () => {
  it('renders the X and O scores', () => {
    render(<ScoreBoard scoreX={3} scoreO={1} />);
    expect(screen.getByTestId('score-x').textContent).toBe('3');
    expect(screen.getByTestId('score-o').textContent).toBe('1');
  });

  it('defaults draws to 0 when not provided', () => {
    render(<ScoreBoard scoreX={0} scoreO={0} />);
    expect(screen.getByTestId('score-draws').textContent).toBe('0');
  });

  it('renders the provided draw count', () => {
    render(<ScoreBoard scoreX={2} scoreO={2} draws={5} />);
    expect(screen.getByTestId('score-draws').textContent).toBe('5');
  });
});
