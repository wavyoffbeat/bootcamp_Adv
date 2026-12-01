import { Moon, Sun } from 'lucide-react';
import { useApp } from '../app/AppContext';
import { Icon } from './Icon';
import styles from './SystemControls.module.css';

/** Figma `Status/Engine` (Connected / Disconnected). */
export function EngineStatus({ connected }: { connected: boolean }) {
  const label = connected ? '분석 엔진 연결됨' : '분석 엔진 연결 끊김';
  return (
    <div className={styles.status} role="status">
      <span className={`${styles.dot} ${connected ? styles.connected : ''}`} aria-hidden="true" />
      <span className={styles.statusLabel}>{label}</span>
    </div>
  );
}

/** Figma `Toggle` (Mode=Light/Dark). */
export function ThemeToggle() {
  const { theme, setTheme } = useApp();
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="다크 모드"
      className={`${styles.toggle} ${dark ? styles.dark : ''}`}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
    >
      <span className={styles.toggleIcon}>
        <Icon as={dark ? Moon : Sun} size={16} />
      </span>
      <span className={styles.knob} />
    </button>
  );
}

export function SystemControls() {
  const { engineConnected } = useApp();
  return (
    <div className={styles.controls}>
      <EngineStatus connected={engineConnected} />
      <ThemeToggle />
    </div>
  );
}
