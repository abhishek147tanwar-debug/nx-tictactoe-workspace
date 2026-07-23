import { HTMLAttributes, ReactNode } from 'react';
import styles from './ui.module.css';

export interface TypographyProps extends HTMLAttributes<
  HTMLHeadingElement | HTMLParagraphElement
> {
  variant?: 'h1' | 'body' | 'status' | 'winner';
  children: ReactNode;
  testId?: string;
}

export function Typography({
  variant = 'body',
  children,
  testId,
  ...props
}: TypographyProps) {
  if (variant === 'h1') {
    return (
      <h1 className={styles.heading} data-testid={testId} {...props}>
        {children}
      </h1>
    );
  }

  if (variant === 'winner') {
    return (
      <p className={styles.winner} data-testid={testId} {...props}>
        {children}
      </p>
    );
  }

  return (
    <div className={styles.bodyText} data-testid={testId} {...props}>
      {children}
    </div>
  );
}

export function PlayerText({ player }: { player: string }) {
  const className = player === 'X' ? styles.strongX : styles.strongO;
  return <strong className={className}>{player}</strong>;
}
