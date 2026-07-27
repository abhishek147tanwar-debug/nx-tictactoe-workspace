import styles from './ui.module.css';

export interface ScoreBoardProps {
  scoreX: number;
  scoreO: number;
  draws?: number;
}

export function ScoreBoard({ scoreX, scoreO, draws = 0 }: ScoreBoardProps) {
  return (
    <div className={styles.scoreBoard} data-testid="score-board">
      <div className={styles.scoreEntry}>
        <span className={styles.strongX}>X</span>
        <span data-testid="score-x">{scoreX}</span>
      </div>
      <div className={styles.scoreEntry}>
        <span>Draws</span>
        <span data-testid="score-draws">{draws}</span>
      </div>
      <div className={styles.scoreEntry}>
        <span className={styles.strongO}>O</span>
        <span data-testid="score-o">{scoreO}</span>
      </div>
    </div>
  );
}
