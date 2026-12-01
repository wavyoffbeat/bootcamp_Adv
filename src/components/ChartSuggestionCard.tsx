import type { ReactNode } from 'react';
import styles from './ChartSuggestionCard.module.css';

type Props = {
  title: string;
  description: string;
  chart: ReactNode;
  recommended?: boolean;
  selected?: boolean;
  onSelect?: () => void;
};

/** Figma `Card/ChartSuggestion` — selectable (radio-like) card. */
export function ChartSuggestionCard({ title, description, chart, recommended, selected, onSelect }: Props) {
  return (
    <div
      role="radio"
      aria-checked={!!selected}
      tabIndex={0}
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect?.();
        }
      }}
    >
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {recommended && <span className={styles.tag}>추천</span>}
      </div>
      <p className={styles.description}>{description}</p>
      <div className={styles.preview}>{chart}</div>
    </div>
  );
}
