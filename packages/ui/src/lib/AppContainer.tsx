import { HTMLAttributes, ReactNode } from 'react';
import styles from './ui.module.css';

export interface AppContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function AppContainer({ children, ...props }: AppContainerProps) {
  return (
    <div className={styles.appContainer} {...props}>
      {children}
    </div>
  );
}
