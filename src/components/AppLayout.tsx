import type { ReactNode } from 'react';
import type { Route } from '../app/router';
import { Sidebar } from './Sidebar';
import { SystemControls } from './SystemControls';
import styles from './AppLayout.module.css';

export function AppLayout({ route, children }: { route: Route; children: ReactNode }) {
  return (
    <div className={styles.app}>
      <Sidebar current={route} />
      <SystemControls />
      <main className={styles.main}>{children}</main>
    </div>
  );
}

/** 756px centered content column. */
export function ContentColumn({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.column} ${className ?? ''}`}>{children}</div>;
}

export function Disclaimer() {
  return <p className={styles.disclaimer}>AI가 부정확한 정보를 제공할 수 있습니다.</p>;
}
