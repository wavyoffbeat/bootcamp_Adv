import { BASELINE, CREDITS_PER_PX, H, W, Grid, Legend, XAxis, colCenter, topRoundedRect } from './chartUtils';
import styles from './Chart.module.css';

type Props = { labels: string[]; values: number[] };

/** Figma `Chart/Bar` — max value highlighted. */
export function BarChart({ labels, values }: Props) {
  const max = Math.max(...values);
  const maxIdx = values.indexOf(max);

  return (
    <figure className={styles.chart} style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`월별 사용량 막대 그래프, 최고 ${max.toLocaleString()}`}>
        <Grid />
        {values.map((v, i) => {
          const h = v / CREDITS_PER_PX;
          const x = colCenter(i, values.length) - 7;
          return (
            <path
              key={labels[i]}
              d={topRoundedRect(x, BASELINE - h, 14, h, 3)}
              className={i === maxIdx ? styles.brand : styles.brandSoft}
            />
          );
        })}
        <text
          x={colCenter(maxIdx, values.length) + 7}
          y={BASELINE - max / CREDITS_PER_PX - 4}
          textAnchor="end"
          className={styles.valueLabel}
        >
          {max.toLocaleString()}
        </text>
        <XAxis labels={labels} />
      </svg>
      <Legend
        items={[
          { label: '월별 사용량', className: styles.brandSoft },
          { label: '최고치', className: styles.brand },
        ]}
      />
    </figure>
  );
}
