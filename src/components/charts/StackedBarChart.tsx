import { BASELINE, CREDITS_PER_PX, H, W, Grid, Legend, XAxis, colCenter, topRoundedRect } from './chartUtils';
import styles from './Chart.module.css';

type Props = {
  labels: string[];
  /** Per column: segment values bottom → top. */
  series: number[][];
  seriesLabels: string[];
};

export const STACK_CLASSES = [styles.brand, styles.magenta, styles.brandMid, styles.neutral];

/** Figma `Chart/StackedBar` — 1px gap between segments, top segment rounded. */
export function StackedBarChart({ labels, series, seriesLabels }: Props) {
  return (
    <figure className={styles.chart} style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="월별 기능별 사용량 누적 막대 그래프">
        <Grid />
        {series.map((segments, col) => {
          const x = colCenter(col, series.length) - 7;
          let y = BASELINE - 1;
          return (
            <g key={labels[col]}>
              {segments.map((v, s) => {
                const h = v / CREDITS_PER_PX;
                y -= h;
                const top = y;
                y -= 1; // gap
                const isTop = s === segments.length - 1;
                return isTop ? (
                  <path key={s} d={topRoundedRect(x, top, 14, h, 3)} className={STACK_CLASSES[s]} />
                ) : (
                  <rect key={s} x={x} y={top} width={14} height={h} className={STACK_CLASSES[s]} />
                );
              })}
            </g>
          );
        })}
        <XAxis labels={labels} />
      </svg>
      <Legend items={seriesLabels.map((label, i) => ({ label, className: STACK_CLASSES[i] }))} />
    </figure>
  );
}
