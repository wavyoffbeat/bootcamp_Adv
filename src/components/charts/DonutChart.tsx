import styles from './Chart.module.css';
import { STACK_CLASSES } from './StackedBarChart';

type Slice = { label: string; share: number };
type Props = { slices: Slice[]; total: number; caption: string };

const R_OUTER = 64;
const R_INNER = 40;

function arc(start: number, end: number) {
  const toXY = (a: number, r: number) => [64 + r * Math.sin(a), 64 - r * Math.cos(a)];
  const large = end - start > Math.PI ? 1 : 0;
  const [x1, y1] = toXY(start, R_OUTER);
  const [x2, y2] = toXY(end, R_OUTER);
  const [x3, y3] = toXY(end, R_INNER);
  const [x4, y4] = toXY(start, R_INNER);
  return `M${x1},${y1} A${R_OUTER},${R_OUTER} 0 ${large} 1 ${x2},${y2} L${x3},${y3} A${R_INNER},${R_INNER} 0 ${large} 0 ${x4},${y4} Z`;
}

/** Figma `Chart/Donut` — clockwise from 12 o'clock, legend on the right. */
export function DonutChart({ slices, total, caption }: Props) {
  const sum = slices.reduce((a, s) => a + s.share, 0);
  let angle = 0;

  return (
    <figure className={`${styles.chart} ${styles.donut}`} style={{ margin: 0, minHeight: 150 }}>
      <svg viewBox="0 0 128 128" role="img" aria-label={`${caption} ${total.toLocaleString()} 비중 도넛 차트`}>
        {slices.map((s, i) => {
          const start = angle;
          angle += (s.share / sum) * Math.PI * 2;
          return (
            <path
              key={s.label}
              d={arc(start, angle)}
              className={STACK_CLASSES[i]}
              stroke="var(--surface-neutral-tertiary)"
              strokeWidth={1.5}
            />
          );
        })}
        <text x={64} y={66} textAnchor="middle" className={styles.donutTotal}>
          {total.toLocaleString()}
        </text>
        <text x={64} y={80} textAnchor="middle" className={styles.donutCaption}>
          {caption}
        </text>
      </svg>
      <ul className={styles.donutLegend}>
        {slices.map((s, i) => (
          <li key={s.label}>
            <span className={`${styles.legendDot} ${STACK_CLASSES[i]}`} aria-hidden="true" />
            <span className={styles.donutLegendLabel}>{s.label}</span>
            <span className={styles.donutLegendValue}>{s.share}%</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
