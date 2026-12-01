import type { LucideIcon } from 'lucide-react';
import { Icon } from './Icon';
import styles from './PromptCard.module.css';

type PromptCardProps = {
  /** Two lines of text (Figma uses a forced line break). */
  lines: [string, string];
  icon: LucideIcon;
  onClick?: () => void;
  disabled?: boolean;
  /** Placeholder skeleton while loading. */
  loading?: boolean;
};

/** Figma `Card/Prompt` (Default / Disabled) — 112px tall, flexible width. */
export function PromptCard({ lines, icon, onClick, disabled, loading }: PromptCardProps) {
  return (
    <button
      type="button"
      className={`${styles.card} ${loading ? styles.loading : ''}`}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      <span className={styles.text}>
        <span className={styles.line}>{lines[0]}</span>
        <span className={styles.line}>{lines[1]}</span>
      </span>
      <Icon as={icon} className={styles.icon} />
    </button>
  );
}
