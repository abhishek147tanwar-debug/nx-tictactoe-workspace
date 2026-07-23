import { HTMLAttributes, ReactNode } from 'react';
import styles from './ui.module.css';

export interface BoardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Board({ children, ...props }: BoardProps) {
  return (
    <div className={styles.board} {...props}>
      {children}
    </div>
  );
}
