import { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './ui.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  testId?: string;
}

export function Button({ children, testId, ...props }: ButtonProps) {
  return (
    <button className={styles.button} data-testid={testId} {...props}>
      {children}
    </button>
  );
}
