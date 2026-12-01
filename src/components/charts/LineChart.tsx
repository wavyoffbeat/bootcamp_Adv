import { useId } from 'react';
import { BASELINE, H, W, Grid, Legend, XAxis, colCenter } from './chartUtils';
import styles from './Chart.module.css';

type Props = { labels: string[]; values: number[]; changeLabel: string };

/** Plot range taken from Figma point positions (y 30.6 → 110.9). */
const TOP = 30.6;
const BOTTOM = 110.9;

/** Figma `Chart/Line` — line + gradient area, last point emphasised. */
export function LineChart({ labels, values, changeLabel }: Props) {
  const gradId = useId();
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pts = values.map((v, i) => ({
    x: colCenter(i, values.length),
    y: BOTTOM - ((v - min) / (max - min || 1)) * (BOTTOM - TOP),
  }));
  const linePath = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
  const last = pts[pts.length - 1];
  const areaPath = `${linePath} L${last.x},${BASELINE} L${pts[0].x},${BASELINE} Z`;

  return (
    <figure className={styles.chart} style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`월별 사용량 추이 꺾은선 그래프, 전월 대비 ${changeLabel}`}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className={styles.areaStart} />
            <stop offset="1" className={styles.areaEnd} />
          </linearGradient>
        </defs>
        <Grid />
        <path d={areaPath} fill={`url(#${gradId})`} />
        <path d={linePath} className={styles.line} />
        {pts.map((p, i) =>
          i === pts.length - 1 ? (
            <circle key={i} cx={p.x} cy={p.y} r={4.5} className={`${styles.point} ${styles.pointLast}`} />
          ) : (
            <circle key={i} cx={p.x} cy={p.y} r={2.6} className={styles.point} />
          ),
        )}
        <text x={last.x + 3} y={last.y - 8} textAnchor="end" className={styles.valueLabel}>
          {changeLabel}
        </text>
        <XAxis labels={labels} />
      </svg>
      <Legend items={[{ label: '누적 추이', className: styles.brand }]} />
    </figure>
  );
}
