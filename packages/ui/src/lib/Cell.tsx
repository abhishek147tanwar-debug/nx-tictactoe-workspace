import { ButtonHTMLAttributes } from 'react';
import styles from './ui.module.css';

export interface CellProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value'
> {
  value: string | null;
  isWinningCell?: boolean;
  testId?: string;
}

export function Cell({
  value,
  isWinningCell = false,
  testId,
  disabled,
  ...props
}: CellProps) {
  let cellClass = styles.cell;

  if (value === 'X') {
    cellClass += ` ${styles.cellX}`;
  } else if (value === 'O') {
    cellClass += ` ${styles.cellO}`;
  }

  if (isWinningCell) {
    cellClass += ` ${styles.cellWinning}`;
  }

  return (
    <button
      className={cellClass}
      data-testid={testId}
      disabled={value !== null || disabled}
      {...props}
    >
      {value}
    </button>
  );
}
